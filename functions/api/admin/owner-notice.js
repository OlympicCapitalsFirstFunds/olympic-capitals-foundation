
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });
}

export async function onRequestGet({ request, env }) {
  const token = env.ADMIN_TOKEN;
  const auth = request.headers.get("Authorization");

  if (!token || auth !== `Bearer ${token}`) {
    return json({ error: "Unauthorized access." }, 401);
  }

  const amount = env.OWNER_RESTORATION_AMOUNT;

  if (!amount) {
    return json({
      error: "Owner restoration amount is not configured."
    }, 503);
  }

  return json({
    title: "Website Restoration",
    message:
      "The website is temporarily offline while the database is upgraded and online operations are restored.",
    label: "Owner restoration budget",
    amount,
    description:
      "Required owner funding for the database upgrade and restoration of online operations."
  });
}
