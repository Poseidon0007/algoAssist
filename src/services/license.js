export const generate = async (username,days) => {
  try {
    const FIREBASE_ADMIN_SECRET =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MGYwZmY5Y2VlMDZhMjI3ODAxYjlkMSIsImlhdCI6MTc2MjU5NDgwOSwiZXhwIjoxNzYzMTk5NjA5fQ.xNRYxeSH77IrUKuMgMRc-q95TyEZjhZg3XDcfdXtxhI";

    const res = await fetch("http://localhost:5000/api/license/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${FIREBASE_ADMIN_SECRET}`,
      },
      body: JSON.stringify({
        hardwareId: username, // hardwareId = username or device id
        days: days
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`License generation failed: ${err}`);
    }

    const data = await res.json();

    // ✅ Return just the license key
    return {
      success: true,
      licenseKey: data.licenseKey,
      expiryDate: data.expiryDate,
    };
  } catch (error) {
    console.error("❌ Error generating license:", error);
    return { success: false, error: error.message };
  }
};

export const validate = async (username, licenseKey) => {
  try {
    const FIREBASE_ADMIN_SECRET =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZTYxMzAxMzFkOWE3OTgyNTk3NThhYiIsImlhdCI6MTc1OTkwODYxMCwiZXhwIjoxNzYwNTEzNDEwfQ.3FK0jEyjMWA1cITBSi5HB8jnqWXZSDsIPx1IvZ1tJbM";

    const res = await fetch("http://localhost:5000/api/license/validate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${FIREBASE_ADMIN_SECRET}`,
      },
      body: JSON.stringify({
        hardwareId: username,
        licenseKey: licenseKey,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`License validation failed: ${err}`);
    }

    const data = await res.json();
    console.log("✅ License validated:", data);
    return data;
  } catch (error) {
    console.error("❌ Error validating license:", error);
    throw error;
  }
};

// services/license.js

export async function createorder(amount, username, plan) {
  try{
    
    const res = await fetch("http://localhost:5000/api/license/create-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, username, plan }),
  });
if (!res.ok) {
      const err = await res.text();
      throw new Error(`order creation failed: ${err}`);
    }

    const data = await res.json();
    console.log("✅ order created:", data);
    return data;
}catch (error) {
    console.error("❌ Error creating order:", error);
    throw error;
  }
  
};

export const expiryDate = async (hardwareId) => {
  try {
    const FIREBASE_ADMIN_SECRET =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZTYxMzAxMzFkOWE3OTgyNTk3NThhYiIsImlhdCI6MTc1OTkwODYxMCwiZXhwIjoxNzYwNTEzNDEwfQ.3FK0jEyjMWA1cITBSi5HB8jnqWXZSDsIPx1IvZ1tJbM";

    const res = await fetch("http://localhost:5000/api/license/expiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${FIREBASE_ADMIN_SECRET}`,
      },
      body: JSON.stringify({ hardwareId }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Cannot fetch expiry: ${errText}`);
    }

    const data = await res.json();
    console.log("✅ Expiry data received:", data);
    return data;
  } catch (error) {
    console.error("❌ Expiry date fetch error:", error);
    return { success: false, error: error.message };
  }
};
