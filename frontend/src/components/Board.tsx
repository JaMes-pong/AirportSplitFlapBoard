import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SplitFlap, Presets } from 'react-split-flap';
import useSound from '../hooks/useSound';
import { getFlightsInfo, padString, FLIGHTS_PER_PAGE } from '../utils';
import './Board.css';
import flapSound from './flap-sound4.mp3';

interface Flight {
	id: number;
	flightNo: string;
	destination: string;
	time: string;
	gate: string;
	status: string;
}

const Board: React.FC = () => {
	const [flights, setFlights] = useState<Flight[]>([]);
	const [currentTime, setCurrentTime] = useState('');
	const [isInitialized, setIsInitialized] = useState(false);
	const [currentPage, setCurrentPage] = useState(0);

	const alphanumWithSpace = React.useMemo(() =>
		Presets.ALPHANUM.concat([' ', '-', ':', '/', '.']),
		[]
	);

	const numWithColon = React.useMemo(() =>
		Presets.NUM.concat([':', ' ', '-']),
		[]
	);

	const previousFlightsRef = useRef<Flight[]>([]);
	const { play: playFlapSound } = useSound(flapSound, 0.3);

	// get total pages
	const totalPages = Math.ceil(flights.length / FLIGHTS_PER_PAGE);

	// get flights for current page
	const displayedFlights = flights.slice(
		currentPage * FLIGHTS_PER_PAGE,
		(currentPage + 1) * FLIGHTS_PER_PAGE
	);

	const updateFlightInfo = useCallback(async () => {
		const newFlights = await getFlightsInfo();
		setFlights(newFlights);
	}, []);

	// init flight data
	useEffect(() => {
		getFlightsInfo().then(newFlights => {
			setFlights(newFlights);
			playFlapSound();
		});
	}, [playFlapSound]);

	// clock update
	useEffect(() => {
		const updateTime = () => {
			const now = new Date();
			const hours = String(now.getHours()).padStart(2, '0');
			const minutes = String(now.getMinutes()).padStart(2, '0');
			const seconds = String(now.getSeconds()).padStart(2, '0');
			setCurrentTime(`${hours}:${minutes}:${seconds}`);
		};

		setTimeout(() => {
			updateTime();
			setIsInitialized(true);
		}, 50);

		const interval = setInterval(updateTime, 1000);
		return () => clearInterval(interval);
	}, []);

	// flight info update
	useEffect(() => {
		const interval = setInterval(() => {
			updateFlightInfo();
		}, 30000);

		return () => clearInterval(interval);
	}, [updateFlightInfo]);

	// page change
	useEffect(() => {
		if (totalPages <= 1) return;

		const interval = setInterval(() => {
			setCurrentPage(prev => {
				const nextPage = (prev + 1) % totalPages;
				playFlapSound();
				return nextPage;
			});
		}, 15000);

		return () => clearInterval(interval);
	}, [totalPages, playFlapSound]);

	// check for flight changes and play sound
	useEffect(() => {
		if (previousFlightsRef.current.length === 0) {
			previousFlightsRef.current = flights;
			return;
		}

		const hasChanges = flights.some((flight, index) => {
			const prevFlight = previousFlightsRef.current[index];
			if (!prevFlight) return true;
			return flight.status !== prevFlight.status ||
				flight.gate !== prevFlight.gate ||
				flight.time !== prevFlight.time;
		});

		if (hasChanges) {
			playFlapSound();
		}

		previousFlightsRef.current = flights;
	}, [flights, playFlapSound]);

	return (
		<div className="airport-board">
			<div className="board-inner">
				<div className="board-header">
					<h1>HONG KONG INTERNATIONAL AIRPORT</h1>
					<h2>DEPARTURES</h2>
					<div className="clock">
						{isInitialized && (
							<SplitFlap
								key="clock"
								value={currentTime}
								chars={numWithColon}
								length={8}
								theme="dark"
								size="large"
								timing={60}
								hinge={true}
							/>
						)}
					</div>
				</div>

				<div className="board-headers">
					<div>FLIGHT</div>
					<div>DESTINATION</div>
					<div>TIME</div>
					<div>GATE</div>
					<div>STATUS</div>
				</div>

				<div className="flight-list">
					{displayedFlights.map(flight => (
						<div key={flight.id} className="flight-row">
							<div className="flight-cell">
								<SplitFlap
									value={padString(flight.flightNo, 6)}
									chars={alphanumWithSpace}
									length={6}
									theme="dark"
									size="medium"
									timing={60}
								/>
							</div>
							<div className="flight-cell">
								<SplitFlap
									value={padString(flight.destination, 20)}
									chars={alphanumWithSpace}
									length={20}
									theme="dark"
									size="medium"
									timing={60}
								/>
							</div>
							<div className="flight-cell">
								<SplitFlap
									value={padString(flight.time, 5)}
									chars={numWithColon}
									length={5}
									theme="dark"
									size="medium"
									timing={60}
								/>
							</div>
							<div className="flight-cell">
								<SplitFlap
									value={padString(flight.gate, 3)}
									chars={alphanumWithSpace}
									length={3}
									theme="dark"
									size="medium"
									timing={60}
								/>
							</div>
							<div className="flight-cell">
								<SplitFlap
									value={padString(flight.status, 10)}
									chars={alphanumWithSpace}
									length={15}
									theme="dark"
									size="medium"
									timing={60}
								/>
							</div>
						</div>
					))}
				</div>

				{totalPages > 1 && (
					<div className="page-indicator">
						Page {currentPage + 1} of {totalPages}
					</div>
				)}
			</div>
		</div>
	);
};

export default Board;
