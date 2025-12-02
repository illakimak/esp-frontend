import React, { useState, useEffect } from 'react';
import '../Main count/main-count.css';
import LineChartComponent from '../Line Chart/line-chart.js';

function Maincount () {

    const [currentCount, setCurrentCount] = useState(0);

    const [isLoading, setIsLoading] = useState(true);
    
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCountData = async () => {
            try {
                const response = await fetch('API');

                if (!response.ok) {
                    throw new Error(`Erro na API: Status ${response.status}`);
                }

                const data =  await response.json();

                setCurrentCount(data.current_count.toLocalString('pt-BR'));
                setError(null);
            } catch(err) {
                console.error("Erro ao buscar dados do Arduino:", err);
                setError("N/A");
                setCurrentCount('N/A');
            } finally {
                setIsLoading(false);
            }
        };

        fetchCountData();

        const intervalId = setInterval(fetchCountData, 5000);
        return () => clearInterval(intervalId);
    }, []);

    return (
    
        <div className='maincountbox'>

            <div className='lefttxtbox'>
            <h4 className='maincounttexts'>Contagem atual</h4>
            <h3 className='currentvalue'>
                {isLoading && !error ? 'Carregando...' : error ? error : currentCount}
            </h3>
            </div>
            <div className='spacebetween'></div>
            <LineChartComponent/>
        </div>

    )

}

export default Maincount;