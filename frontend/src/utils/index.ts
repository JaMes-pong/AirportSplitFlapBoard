export const defaultFlightData = [
    { id: 1, flightNo: 'CX888', destination: 'TOKYO', time: '20:30', gate: 'G12', status: 'BOARDING' },
    { id: 2, flightNo: 'BA015', destination: 'LONDON', time: '21:15', gate: 'G24', status: 'ON TIME' },
    { id: 3, flightNo: 'UA863', destination: 'SAN FRANCISCO', time: '22:00', gate: 'G35', status: 'DELAYED' },
    { id: 4, flightNo: 'SQ001', destination: 'SINGAPORE', time: '22:45', gate: 'G18', status: 'ON TIME' },
    { id: 5, flightNo: 'EK385', destination: 'DUBAI', time: '23:30', gate: 'G42', status: 'ON TIME' },
    { id: 6, flightNo: 'QF129', destination: 'SYDNEY', time: '00:15', gate: 'G28', status: 'BOARDING' },
];

export const FLIGHTS_PER_PAGE = 10;

export const getFlightsInfo = async () => {
    const baseUrl = import.meta.env.SERVER_BASE_URL || 'http://localhost:3000';
    const url = `${baseUrl}/get-flights-info`;

    try {
        const response = await fetch(url);
        return await response.json();
    }
    catch (error) {
        console.error('Error fetching flight data:', error);
    }
};

export const padString = (str: string, length: number): string => {
    if (!str) return '';

    return str.toUpperCase().padEnd(length, ' ');
};