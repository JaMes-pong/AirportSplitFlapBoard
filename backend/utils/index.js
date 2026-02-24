const AIRPORT_DATA = require('./airports.json');

const FLIGHT_INFO_BASE_URL = 'https://www.hongkongairport.com/flightinfo-rest/rest/flights/past';

const getTodayDate = () => {
    const date = new Date();
    const year = date.getFullYear().toString();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');

    const formattedDate = `${year}-${month}-${day}`;

    return formattedDate;
};

const buildFlightInfoUrl = (date, arrival = false, cargo = false) => {
    return `${FLIGHT_INFO_BASE_URL}?date=${date}&arrival=${arrival}&lang=en&cargo=${cargo}`
};

const filterFlights = (flights) => {
  const now = new Date();
  const startTime = new Date(now.getTime() - 3 * 60 * 1000); // 3 minutes ago
  const endTime = new Date(now.getTime() + 3 * 60 * 60 * 1000); // 3 hours from now
  
  return flights.filter(flight => {
    const [hours, minutes] = flight.time.split(':').map(Number);
    
    const flightTime = new Date();
    flightTime.setHours(hours, minutes, 0, 0);

    return flightTime >= startTime && flightTime <= endTime;
  });
}

const dataHandler = (data) => {
    if (!data || data.length === 0) return [];

    const flights = [];

    for (const flightData of data) {
        if (flightData.date && flightData.date == getTodayDate()) {
            const flightList = flightData.list || [];
            let idx = 0;

            if (flightList.length > 0) {
                for (const flight of flightList) {
                    const flightNum = flight.flight[0].no;
                    const destIata = flight.destination[0];
                    const time = flight.time;
                    const gate = flight.gate;
                    const status = flight.status;

                    const destAirportData = AIRPORT_DATA.find(airports => airports.iata === destIata);
                    let dest;

                    if (!destAirportData) {
                        console.log('Error, missing aiport:', destIata);
                    } else {
                        dest = destAirportData.city;
                    }

                    flights.push({
                        id: idx,
                        flightNo: flightNum,
                        destination: dest, 
                        time,
                        gate,
                        status: status ? status : 'ON TIME'
                    })
                    
                    idx++;
                }
            }
        }
    }

    const recentFlight = filterFlights(flights);

    return recentFlight;
};
    
module.exports = {
    getTodayDate,
    buildFlightInfoUrl,
    dataHandler
};