const fs = require('fs');

async function fetchAndConvertToJson(url, outputPath) {
    try {
        const response = await fetch(url);
        const text = await response.text();

        const lines = text.trim().split('\n');
        const airports = lines.map(line => {
            const values = line.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g)
                .map(v => v.replace(/^"|"$/g, ''));

            return {
                id: parseInt(values[0]),
                name: values[1],
                city: values[2],
                country: values[3],
                iata: values[4],
                // icao: values[5],
                // latitude: parseFloat(values[6]),
                // longitude: parseFloat(values[7]),
                // altitude: parseInt(values[8]),
                // timezone: parseInt(values[9]),
                // dst: values[10],
                // tz_database: values[11],
                // type: values[12],
                // source: values[13]
            };
        });

        const updatedAirports = airports.concat([
            {
                id: airports[airports.length - 1].id + 1,
                name: 'Chinggis Khaan International Airport',
                city: 'Ulaanbaatar',
                country: 'Mongolia',
                iata: 'UBN',
            },
            {
                id: airports[airports.length - 1].id + 2,
                name: 'Chengdu Tianfu International Airport',
                city: 'Chengdu',
                country: 'China',
                iata: 'TFU',
            },
            {
                id: airports[airports.length - 1].id + 3,
                name: 'Yinchuan Hedong International Airport',
                city: 'Yinchuan',
                country: 'China',
                iata: 'INC',
            }
        ]);

        fs.writeFileSync(outputPath, JSON.stringify(updatedAirports, null, 2));
        console.log(`✓ Fetched and converted ${updatedAirports.length} airports to JSON`);
        return updatedAirports;
    } catch (error) {
        console.error('Error:', error.message);
        throw error;
    }
}

// Usage
const url = 'https://raw.githubusercontent.com/jpatokal/openflights/master/data/airports.dat';
fetchAndConvertToJson(url, './utils/airports.json');
