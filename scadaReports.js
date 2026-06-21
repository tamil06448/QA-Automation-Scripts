const { Client } = require('pg');

// PostgreSQL connection configuration
const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: '123456',
  port: 5432, // Default PostgreSQL port
});

// Input data
const input = {
  scada: ["scada1", "scada2"],
  reports: [
    {
      name: "report 1",
      type: "line",
      tags: ["tag1", "tag2"]
    },
    {
      name: "report 2",
      type: "bar",
      tags: ["tag3", "tag4"]
    },
    {
      name: "report 3",
      type: "pie",
      tags: ["tag5", "tag6"]
    }
  ]
};

const GATEWAY_ID = [108];
const SOURCE_IDS = [39, 68];
const TAG_IDS = [1, 2];

(async () => {
  try {
    // Connect to the PostgreSQL database
    await client.connect();

    // Insert into scada_design table and return inserted IDs
    const scadaInsertQuery = `
      INSERT INTO public.scada_design
      (scada_name, design_info, property_info, "customerId")
      VALUES ${input.scada.map((scadaName) => `('${scadaName}', '{}', NULL, 37)`).join(', ')}
      RETURNING design_id;
    `;

    console.log('Executing query for scada_design:', scadaInsertQuery);
    const scadaResult = await client.query(scadaInsertQuery);
    const scadaIds = scadaResult.rows.map(row => row.design_id);
    console.log('Inserted scada_design IDs:', scadaIds);

    // Insert into report_info table and return inserted IDs
    const reportInsertQuery = `
      INSERT INTO public.report_info
      (report_name, report_info, property_info, "customerId", "tagIdxs", "aggreType")
      VALUES ${input.reports.map((report) => {
      const tagValues = GATEWAY_ID.flatMap(gatewayId =>
        SOURCE_IDS.flatMap(sourceId =>
          TAG_IDS.map(tagId => `${gatewayId}_${sourceId}_${tagId}`)
        )
      );
      return `('${report.name}', '{}', '{}', 37, '${JSON.stringify(tagValues)}', 0)`;
    }).join(', ')}
      RETURNING report_id;
    `;

    console.log('Executing query for report_info:', reportInsertQuery);
    const reportResult = await client.query(reportInsertQuery);
    const reportIds = reportResult.rows.map(row => row.report_id);
    console.log('Inserted report_info IDs:', reportIds);

    // Construct dashboard_info for multiple reports
    const dashboardInfo = {
      scada: {
        DivHeight: "55",
        divTile: "Live Data",
        key: "scada",
        pages: 3,
        pageArr: [{
          rows: 1,
          rowArr: [{
            cols: 1,
            colArr: scadaIds.map(designId => ({
              design_id: designId,
              reportType: "history",
              width: "100%",
              height: "100%",
              name: "Power"
            }))
          }]
        }]
      },
      reports: [{
        tab: "Energy",
        details: reportIds.map(reportId => ({
          reportId,
          width: "50%",
          height: "50vh"
        }))
      }],
      templateType: "template-1",
      type: 2
    };
    const updatedOnTimestamp = Date.now();
    const dashboardInsertQuery = `
      INSERT INTO public.dashboard_design_details
      (dashboard_info, users_info, "cId", status, "name", updated_on, "type")
      VALUES (
        '${JSON.stringify(dashboardInfo)}', 
        ',53,', 
        37, 
        1, 
        'Janitza Power Analyser', 
    ${updatedOnTimestamp}, 
        2
      );
    `;

    console.log('Executing query for dashboard_design_details:', dashboardInsertQuery);
    await client.query(dashboardInsertQuery);

    console.log('All data inserted successfully!');
  } catch (err) {
    console.error('Error executing queries:', err);
  } finally {
    // Disconnect from the PostgreSQL database
    await client.end();
  }
})();
