import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface TokenResponse {
  access_token: string;
  authorization: string;
  refresh_token: string;
  expires_in: number;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const stateParam = url.searchParams.get("state");

    if (!code) {
      return new Response("Authorization code not found", { status: 400 });
    }

    let userId: string | null = null;
    let appUrl: string | null = null;

    if (stateParam) {
      try {
        const stateData = JSON.parse(atob(stateParam));
        userId = stateData.user_id || null;
        appUrl = stateData.app_url || null;
      } catch {
        return new Response("Invalid state parameter", { status: 400 });
      }
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const REDIRECT_URI = `${supabaseUrl}/functions/v1/oauth-callback`;
    const client_id = Deno.env.get("ZID_CLIENT_ID");
    const client_secret = Deno.env.get("ZID_CLIENT_SECRET");

    if (!client_id || !client_secret) {
      return new Response(
        JSON.stringify({ error: "Missing server configuration" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const payload = {
      grant_type: "authorization_code",
      client_id: client_id,
      client_secret: client_secret,
      redirect_uri: REDIRECT_URI,
      code: code,
    };

    const tokenResponse = await fetch("https://oauth.zid.sa/oauth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const tokenData: TokenResponse = await tokenResponse.json();

    if (!tokenResponse.ok) {
      console.error("Token exchange failed:", tokenResponse.status, tokenData);
      const redirectUrl = appUrl
        ? `${appUrl}?error=${encodeURIComponent("Failed to exchange token")}`
        : null;
      if (redirectUrl) {
        return new Response(null, { status: 302, headers: { Location: redirectUrl } });
      }
      return new Response(
        JSON.stringify({ error: "Failed to exchange token", details: tokenData }),
        {
          status: tokenResponse.status,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const profileResponse = await fetch("https://api.zid.sa/v1/managers/account/profile", {
      method: "GET",
      headers: {
        "Accept": "application/json",
        "Authorization": tokenData.authorization,
        "X-Manager-Token": tokenData.access_token,
        "Accept-Language": "en",
      },
    });

    let storeName: string | null = null;

    if (profileResponse.ok) {
      const profileData = await profileResponse.json();
      storeName = profileData.store?.name || profileData.name || null;
    }

    const supabase = createClient(
      supabaseUrl,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const storeData: Record<string, unknown> = {
      client_id,
      client_secret,
      authorization_token: tokenData.authorization,
      access_token: tokenData.access_token,
      refresh_token: tokenData.refresh_token,
      token_expiry: new Date(Date.now() + (tokenData.expires_in * 1000)).toISOString(),
      store_name: storeName,
    };

    if (userId) {
      storeData.user_id = userId;
    }

    const { error: dbError } = await supabase
      .from("stores")
      .upsert(storeData, {
        onConflict: "client_id,client_secret",
      })
      .select();

    if (dbError) {
      console.error("Database error:", dbError);
      const redirectUrl = appUrl
        ? `${appUrl}?error=${encodeURIComponent("Failed to save store connection")}`
        : null;
      if (redirectUrl) {
        return new Response(null, { status: 302, headers: { Location: redirectUrl } });
      }
      return new Response(
        JSON.stringify({ error: "Failed to save store connection", details: dbError.message }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const finalRedirect = appUrl ? `${appUrl}?success=true` : supabaseUrl;

    return new Response(null, {
      status: 302,
      headers: {
        Location: finalRedirect,
      },
    });
  } catch (error) {
    console.error("OAuth callback error:", error);

    const errorMessage = error instanceof Error ? error.message : "Internal server error";

    return new Response(
      JSON.stringify({ error: "Internal server error", details: errorMessage }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
