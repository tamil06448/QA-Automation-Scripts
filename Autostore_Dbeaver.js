const { Client } = require("pg");
const path = require('path');
const fs = require('fs');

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
    firstName: "forgings",
    lastName: "kayjay",
    companyName: "",
    created_date: Date.now(),
    user_type: "1",
    tbstatus: "1",
    country_id: "88",
    pwdHash:
      "fc35d6a297316f2daf019f59759b0ba8557a2e6cc69756d3a3d9c447cf6397d7c283043f89fc62a71f58440b0a5137962d1bb2b54bf520dcc5963b39802c6173",
    pwdSalt: "1eb2899fce6fea03",
    contactNumber: "1010101010",
    emailId: "hos@kayjayforgings.com",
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
      name: "forgings-GW",
      description: "forgings GW",
      ipaddress: null,
      customerId: customerId,
      macaddress: '["dca632da9518", "dca632da9518"]',
      uid: "467a25ce-5926-4859-ba57-00710dc9a1e8",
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
    const sourceGatewayId = 87;
    const devicesQuery = `SELECT * FROM public.devices WHERE gateway_id = $1;`;
    const devicesResult = await client.query(devicesQuery, [sourceGatewayId]);
    const devices = devicesResult.rows;

    // console.log("Devices fetched:", devices);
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
        // console.log("Executing query:", newDeviceQuery, {
        //   deviceId: maxDeviceId,             // Incremented deviceId
        //   productId: device.productId,       // Product ID
        //   deviceName: device.deviceName,     // Device Name
        //   serialNumber: device.serialNumber, // Serial Number
        //   utcoffset: device.utcoffset,       // UTC Offset
        //   created_date: device.created_date, // Created Date
        //   status: device.status,             // Status
        //   deviceInfo: device.deviceInfo,     // Device Info JSON
        //   deviceState: device.deviceState,   // Device State
        //   lastmodified_date: device.lastmodified_date, // Last Modified Date
        //   gatewayId: gatewayId,              // New Gateway ID
        //   sourceId: device.sourceId,         // Source ID
        //   customerId: customerId,            // Customer ID
        //   specific_type: device.specific_type // Specific Type
        // });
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

    // console.log("Tags Table Fetched:", tags);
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

    const sourceCustomerId = 37; // Input customer ID

    const scadaDesignQuery = `SELECT * FROM public.scada_design WHERE "customerId" = $1;`;
    const scadaResult = await client.query(scadaDesignQuery, [sourceCustomerId]);
    const scadaRecords = scadaResult.rows;
    let newDesignIds = []; // Collect all newDesignIds here

    if (scadaRecords.length === 0) {
      console.log(`No SCADA designs found for customer ID: ${sourceCustomerId}`);
    } else {
      for (const design of scadaRecords) {
        const updatedString = updateString(design.design_info, sourceGatewayId, gatewayId);

        const newScadaQuery = `
      INSERT INTO public.scada_design
      ("scada_name", design_info, property_info, "customerId")
      VALUES ($1, $2, $3, $4)
      RETURNING design_id;
    `;
        const values = [design.scada_name, updatedString, design.property_info, customerId];

        try {
          const result = await client.query(newScadaQuery, values);
          const newDesignId = result.rows[0].design_id;
          newDesignIds.push(newDesignId); // Store the ID
          console.log(`New SCADA design inserted with ID: ${newDesignId}`);

          const scadaPropertiesQuery = `SELECT * FROM public.scada_properties WHERE "design_id" = $1;`;
          const scadaPropertiesResult = await client.query(scadaPropertiesQuery, [design.design_id]);
          const scadaPropertiesRecords = scadaPropertiesResult.rows;
          console.log("scadaPropertiesQuery", scadaPropertiesQuery)
          console.log("scadaPropertiesResult", scadaPropertiesResult)
          console.log("scadaPropertiesRecords", scadaPropertiesRecords)

          if (scadaPropertiesRecords.length === 0) {
            console.log(`No SCADA properties found for design ID: ${design.design_id}`);
          } else {
            for (const property of scadaPropertiesRecords) {
              const updatedPropertiesString = updatePropertiesString(property.properties, sourceGatewayId, gatewayId);

              const scadaPropertiesQuery = `
            INSERT INTO public.scada_properties
            (design_id, properties, "comp_id", "type")
            VALUES ($1, $2, $3, $4)
            RETURNING design_id;
          `;
              const propertyValues = [
                // property.prop_id,
                newDesignId, // Use new design ID
                updatedPropertiesString,
                property.comp_id,
                property.type,
              ];

              try {
                const propertyInsertResult = await client.query(scadaPropertiesQuery, propertyValues);
                console.log(`New SCADA property inserted with ID: ${propertyInsertResult.rows[0].design_id}`);
              } catch (error) {
                console.error(`Error inserting SCADA property for design ID: ${newDesignId}`, error);
              }
            }
          }
        } catch (error) {
          console.error(`Error inserting SCADA design for customer ID: ${customerId}`, error);
        }
      }
    }

    console.log("SCADA data update completed successfully.");

    const ReportsQuery = `SELECT * FROM public.report_info WHERE "customerId" = $1;`;
    const ReportsResult = await client.query(ReportsQuery, [sourceCustomerId]);
    const ReportsRecords = ReportsResult.rows;
    console.log("ReportsQuery", ReportsQuery)
    console.log("ReportsResult", ReportsResult)
    console.log("ReportsRecords", ReportsRecords)
    let reportIds = []; // Collect all report IDs here

    try {
      if (ReportsRecords.length === 0) {
        console.log(`No ReportsRecords found for customer ID: ${sourceCustomerId}`);
      } else {
        for (const report of ReportsRecords) {
          // Update the fields that might include the gateway ID
          const updatedReportInfo = updateReportsString(
            report.report_info,
            sourceGatewayId,
            gatewayId
          );
          const updatedPropertyInfo = updateReportsString(
            report.property_info,
            sourceGatewayId,
            gatewayId
          );
          const updatedTagIdxs = updateReportsString(
            report.tagIdxs,
            sourceGatewayId,
            gatewayId
          );

          // Insert the updated report into the new customer ID
          const ReportQuery = `
        INSERT INTO public.report_info
        (report_name, report_info, property_info, "customerId", "tagIdxs", "aggreType")
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING report_id;
      `;

          const reportvalues = [
            report.report_name,
            JSON.stringify(updatedReportInfo), // Updated report_info JSON field
            JSON.stringify(updatedPropertyInfo), // Updated property_info JSON field
            customerId, // New customer ID
            JSON.stringify(updatedTagIdxs), // Updated tagIdxs JSON field
            report.aggreType, // AggreType
          ];
          console.log("ReportQuery", ReportQuery)
          console.log("values", reportvalues)

          try {
            const reportResult = await client.query(ReportQuery, reportvalues);
            const newReportId = reportResult.rows[0].report_id;
            reportIds.push(newReportId); // Store the report ID
            console.log(
              `New report inserted with ID: ${reportResult.rows[0].report_id}`
            );
          } catch (error) {
            console.error(
              `Error inserting report for gatewayId: ${gatewayId}`,
              error
            );
          }
        }
        console.log("Reports data updated successfully.");
      }
    }
    catch (error) {
      console.error("Error during data insertion:####", error);
    }

    const DashboardsQuery = `SELECT * FROM public.dashboard_design_details WHERE "cId" = $1;`;
    console.log("DashboardsQuery", DashboardsQuery)
    try {
      const DashboardsResult = await client.query(DashboardsQuery, [sourceCustomerId]);
      const DashboardRecords = DashboardsResult.rows;

      console.log("DashboardsResult", DashboardsResult)
      console.log("DashboardRecords", DashboardRecords)

      if (!DashboardRecords || DashboardRecords.length === 0) {
        console.log(`No DashboardRecords found for customer ID: ${sourceCustomerId}`);
        return;
      }

      let fileContent;
      let dashboardData;

      const filePath = 'C:\\Daacoworks-Files\\dashboard_file.txt';

      if (!fs.existsSync(filePath)) {
        console.error('File does not exist:', filePath);
        return;
      }

      try {
        // Read the file content
        const fileContent = fs.readFileSync(filePath, 'utf-8');

        if (!fileContent) {
          throw new Error('File content is empty');
        }

        console.log('File Content:', fileContent);

        // Parse the file content into JSON
        dashboardData = JSON.parse(fileContent);

        console.log('Parsed Data:', dashboardData); // Display parsed data

        // Check for 'dash_board_info' property
        if (dashboardData.hasOwnProperty('dash_board_info')) {
          console.log("Found 'dash_board_info'");
        } else {
          console.error("Property 'dash_board_info' does not exist in dashboardData");
          return;
        }
      } catch (error) {
        console.error('Error processing the file:', error.message);
        return;
      }

      console.log('File Path:', filePath);

      for (const Dashboard of DashboardRecords) {

        if (dashboardData && dashboardData.dash_board_info) {
          const updatedDashboardInfo = updateDashboardString(
            dashboardData.dash_board_info,
            newDesignIds, // Pass collected design IDs
            reportIds // Pass collected report IDs
          );
          console.log("Updated Dashboard Info:", updatedDashboardInfo);
          console.log("dashboardData:", dashboardData);
          console.log("newDesignId:", newDesignIds);
          console.log("report_id:", reportIds);

          const DashboardQuery = `
                INSERT INTO public.dashboard_design_details
                (dashboard_info, users_info, "cId", status, "name", updated_on, "type")
                VALUES ($1, $2, $3, $4, $5, $6, $7)
                RETURNING id;
            `;
          const updated_on = Date.now()
          console.log("report_id:", reportIds);
          const dashboardvalues = [
            JSON.stringify(updatedDashboardInfo),
            Dashboard.users_info,
            customerId, // New customer ID
            Dashboard.status,
            Dashboard.name,
            Dashboard.updated_on, // Ensure this is correct
            Dashboard.type
          ];

          console.log("!!!!DashboardQuery", DashboardQuery)
          console.log("###dashboardvalues", dashboardvalues)

          try {
            const DashboardsResult = await client.query(DashboardQuery, dashboardvalues);
            console.log(`New Dashboard inserted with ID: ${DashboardsResult.rows[0].id}`);
            console.log("###DashboardsResult", DashboardsResult)
          } catch (error) {
            console.error(`Error inserting Dashboard for customer ID: ${customerId}`, error);
          }
        } else {
          console.error("Dashboard_info is missing or invalid");
          return;
        }
      }
      console.log("Dashboard data updated successfully.");

    } catch (error) {
      console.error("Error during data insertion:", error);
    } finally {
      await client.end();
    }
  }
  catch (error) {
    console.error("Error during data insertion:", error);
  } finally {
    await client.end();
  }

}

function updateString(design, sourceGatewayId, gatewayId) {
  return design.replaceAll(`${sourceGatewayId}_`, `${gatewayId}_`);
}

function updatePropertiesString(properties, sourceGatewayId, gatewayId) {
  return properties.replaceAll(`${sourceGatewayId}_`, `${gatewayId}_`);
}

// Function to update fields containing the gatewayId
function updateReportsString(field, sourceGatewayId, gatewayId) {
  if (typeof field === "string") {
    // Replace all occurrences of sourceGatewayId followed by an underscore with the new gatewayId
    return field.replaceAll(`${sourceGatewayId}_`, `${gatewayId}_`);
  } else if (typeof field === "object") {
    // For JSON objects, recursively update strings
    return JSON.parse(
      JSON.stringify(field, (key, value) => {
        if (typeof value === "string") {
          return value.replaceAll(`${sourceGatewayId}_`, `${gatewayId}_`);
        }
        return value;
      })
    );
  } else {
    console.warn("Field is neither string nor object:", field);
    return field; // Return the field unchanged if it's neither string nor object
  }

}


function updateDashboardString(field, newDesignId, report_id) {
  let designIndex = 0;
  let reportIndex = 0;

  return JSON.parse(
    JSON.stringify(field, (key, value) => {
      if (Array.isArray(value)) {
        return value.map((item) => {
          if (item.design_id && typeof item.design_id === "string" && item.design_id.startsWith("scada")) {
            item.design_id = Number(newDesignId[designIndex++]) || item.design_id.replace("scada", "");
          }
          if (item.report_id && typeof item.report_id === "string" && item.report_id.startsWith("report")) {
            item.report_id = Number(report_id[reportIndex++]) || item.report_id.replace("report", "");
          }
          return item;
        });
      }
      return value;
    })
  );
}



insertData();

