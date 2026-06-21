const { Client } = require("pg");

// PostgreSQL client configuration
const client = new Client({
  user: "postgres",
  host: "localhost",
  database: "postgres",
  password: "123456",
  port: 5432, // Default PostgreSQL port
});

// Input data
const inputData = {
  admin: {
    firstName: "Ajith",
    lastName: "Kumar",
    companyName: "Accenture",
    created_date: Date.now(),
    user_type: "1",
    tbstatus: "1",
    country_id: "98",
    pwdHash:
      "fc35d6a297316f2daf019f59759b0ba8557a2e6cc69756d3a3d9c447cf6397d7c283043f89fc62a71f58440b0a5137962d1bb2b54bf520dcc5963b39802c6173",
    pwdSalt: "1eb2899fce6fea03",
    contactNumber: "9898678909",
    emailId: "Ajith@gmail.com",
    zone: "-330",
  },
};
inputData.user = {
  userId: inputData.admin.emailId,
  emailId: inputData.admin.emailId,
  firstName: inputData.admin.firstName,
  lastName: inputData.admin.lastName,
  companyName: inputData.admin.companyName,
  contactNumber: inputData.admin.contactNumber,
  pwdSalt: inputData.admin.pwdSalt,
  pwdHash: inputData.admin.pwdHash,
  created_date: inputData.admin.created_date,
  timezone: inputData.admin.zone,
  utcoffset: "-330",
  user_type: inputData.admin.user_type,
  tbstatus: inputData.admin.tbstatus,
  designation: null,
  license_type: null,
  licenseId: "1",
  secondary_cId: "0",
  report_to_num: "0",
};

async function insertData() {
  try {
    await client.connect();

    // Insert admin data into the customer table
    const admin = inputData.admin;
    const customerQuery = `
      INSERT INTO public.new_customer
      ("firstName", "lastName", "companyName", created_date, user_type, tbstatus, country_id, "pwdHash", "pwdSalt", "contactNumber", "emailId", "zone")
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      ON CONFLICT DO NOTHING
      RETURNING "customerId";
    `;
    const customerResult = await client.query(customerQuery, [
      admin.firstName,
      admin.lastName,
      admin.companyName,
      admin.created_date,
      admin.user_type,
      admin.tbstatus,
      admin.country_id,
      admin.pwdHash,
      admin.pwdSalt,
      admin.contactNumber,
      admin.emailId,
      admin.zone,
    ]);
    const customerId = customerResult.rows[0]?.customerId;
    if (!customerId) {
      console.log("Admin data already exists. Skipping insertion.");
      return;
    }
    console.log(`Admin data inserted successfully with customerId: ${customerId}`);

    // Insert user data into the users table
    const user = inputData.user;
    const userQuery = `
      INSERT INTO public.users
      ("userId", "emailId", "firstName", "lastName", "companyName", "contactNumber", "pwdSalt", "pwdHash", created_date, timezone, utcoffset, user_type, tbstatus, "customerId", report_to, designation, license_type, "licenseId", "secondary_cId", report_to_num)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)
      ON CONFLICT DO NOTHING;
    `;
    await client.query(userQuery, [
      user.userId,
      user.emailId,
      user.firstName,
      user.lastName,
      user.companyName,
      user.contactNumber,
      user.pwdSalt,
      user.pwdHash,
      user.created_date,
      user.timezone,
      user.utcoffset,
      user.user_type,
      user.tbstatus,
      customerId,
      user.report_to,
      user.designation,
      user.license_type,
      user.licenseId,
      user.secondary_cId,
      user.report_to_num,
    ]);
    console.log("User data inserted successfully");

    // Insert gateway data into the gateways table
    const gatewayInput = {
      name: "Gateway_wide",
      description: "Row-1",
      ipaddress: null,
      customerId: customerId,
      macaddress: '["ffe45f014e7a", "kke45f014e7a"]',
      uid: "Row_line-1",
      zone: admin.zone,
      country_id: admin.country_id,
      facId: "1",
    };
    const gatewayQuery = `
      INSERT INTO public.gateways
      ("name", description, ipaddress, "customerId", macaddress, uid, "zone", country_id, "facId")
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING "gateway_id";
    `;
    const gatewayResult = await client.query(gatewayQuery, [
      gatewayInput.name,
      gatewayInput.description,
      gatewayInput.ipaddress,
      gatewayInput.customerId,
      gatewayInput.macaddress,
      gatewayInput.uid,
      gatewayInput.zone,
      gatewayInput.country_id,
      gatewayInput.facId,
    ]);
    const gatewayId = gatewayResult.rows[0]?.gateway_id;
    if (!gatewayId) {
      console.log("Gateway already exists. Skipping insertion.");
      return;
    }
    console.log(`Gateway inserted successfully with gateway_id: ${gatewayId}`);

    // Fetch current maximum deviceId
    const maxDeviceIdQuery = `SELECT MAX("deviceId") AS maxDeviceId FROM public.devices;`;
    const maxDeviceIdResult = await client.query(maxDeviceIdQuery);
    let maxDeviceId = maxDeviceIdResult.rows[0]?.maxDeviceId || 0;

    // // Fetch devices linked to the source gateway_id
    const sourceGatewayId = 129;
    const devicesQuery = `SELECT * FROM public.devices WHERE gateway_id = $1;`;
    const devicesResult = await client.query(devicesQuery, [sourceGatewayId]);
    const devices = devicesResult.rows;

    console.log("Devices fetched:", devices);
    if (devices.length === 0) {
      console.error(`No devices found for gateway_id ${sourceGatewayId}`);
      return;
    }

    for (const device of devices) {
      maxDeviceId++; // Increment deviceId for each new device
      try {
        const newDeviceQuery = `
          INSERT INTO public.devices
          ("productId", "deviceName", "serialNumber", utcoffset, created_date, status, "deviceInfo", "deviceState", lastmodified_date, gateway_id, "sourceId", "customerId", specific_type)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13);
        `;
        await client.query(newDeviceQuery, [
          // maxDeviceId, // Updated deviceId
          device.productId,
          device.deviceName,
          device.serialNumber,
          device.utcoffset,
          device.created_date,
          device.status,
          device.deviceInfo,
          device.deviceState,
          device.lastmodified_date,
          gatewayId, // New gateway_id
          device.sourceId,
          customerId,
          device.specific_type,
        ]);
        console.log("Executing query:", newDeviceQuery, {
          deviceId: maxDeviceId,             // Incremented deviceId
          productId: device.productId,       // Product ID
          deviceName: device.deviceName,     // Device Name
          serialNumber: device.serialNumber, // Serial Number
          utcoffset: device.utcoffset,       // UTC Offset
          created_date: device.created_date, // Created Date
          status: device.status,             // Status
          deviceInfo: device.deviceInfo,     // Device Info JSON
          deviceState: device.deviceState,   // Device State
          lastmodified_date: device.lastmodified_date, // Last Modified Date
          gatewayId: gatewayId,              // New Gateway ID
          sourceId: device.sourceId,         // Source ID
          customerId: customerId,            // Customer ID
          specific_type: device.specific_type // Specific Type
        });
        
        
        console.log(`Device ${device.deviceName} inserted successfully.`);
      } catch (error) {
        console.error(`Error inserting device ${device.deviceName}:`, error);
      }
    }

    console.log("Devices copied and inserted with new deviceId and gateway_id.");

    // Fetch and insert tags
    const tagsQuery = `SELECT * FROM public.tags WHERE gateway_id = $1;`;
    const tagsResult = await client.query(tagsQuery, [sourceGatewayId]);
    const tags = tagsResult.rows;

    console.log("Tags Table Fetched:", tags);
    if (tags.length === 0) {
      console.error(`No tags found for gateway_id ${sourceGatewayId}`);
      return;
    }

    for (const tag of tags) {
      try {
        const newTagQuery = `
          INSERT INTO public.tags
          ("name", "sourceId", alias_name, gateway_id, "dataTypeId", "tagId")
          VALUES ($1, $2, $3, $4, $5, $6);
        `;
        await client.query(newTagQuery, [
          tag.name,
          tag.sourceId,
          tag.alias_name,
          gatewayId, // New gateway_id
          tag.dataTypeId,
          tag.tagId,
        ]);
        console.log(`Tag ${tag.name} inserted successfully.`);
      } catch (error) {
        console.error(`Error inserting tag ${tag.name}:`, error);
      }
    }

    console.log("Tags copied and inserted with new gateway_id.");
  } catch (error) {
    console.error("Error inserting data:", error);
  } finally {
    await client.end();
  }
}

insertData();

