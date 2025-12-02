import React, { useState, useEffect } from 'react';
import '../Low charts/low-charts.css';
import Img1 from '../../assets/icons8-clock-128.png';
import Img2 from '../../assets/icons8-factory-96.png';
import Img3 from '../../assets/icons8-clock-12.png';
import Img4 from '../../assets/icons8-blockchain-technology-64.png';


function Lowcharts () {

    const [lowChartsData, setLowChartsData] = useState([
        { id: 1, nome: 'A', imagem: Img1, titulo: 'Tempo em atividade', valor: "40:35:15" },
        { id: 2, nome: 'B', imagem: Img3, titulo: 'Tempo em pausa', valor: "7:13:02"  },
        { id: 3, nome: 'C', imagem: Img2, titulo: 'Meta de produção', valor: "745.890"  },
        { id: 4, nome: 'D', imagem: Img4, titulo: 'Contagem total', valor: "105.764"  },
    ]);

    const timeToSeconds = (timeStr) => {
        const [ h, m, s ] = timeStr.split(':').map(Number);
        return h* 3600 + m * 60 + s;
    };

    const secondsToTime = (totalSeconds) => {
        const h =  String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
        const m =  String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
        const s =  String(totalSeconds % 60).padStart(2, '0');
        return `${h}:${m}:${s}`
    };


    const [activeTimeSeconds, setActiveTimeSeconds] = useState(timeToSeconds(lowChartsData.find(item => item.id === 1).valor))
    
    const increaseCount = parseInt(lowChartsData.find(item => item.id === 4).valor.replace('.', '').replace(',',''));

    const [productionCount, setProductionCount] = useState(increaseCount);

    useEffect(() => {
        const interval =  setInterval(() => {
            setActiveTimeSeconds(prevSeconds => prevSeconds + 1);
        }, 1000);
        
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const countInterval = setInterval(() => {
            setProductionCount(prevCount => prevCount + 1);
        }, 4000);

        return () => clearInterval(countInterval);
    }, []);
   
    useEffect(() => {
        setLowChartsData(prevData => prevData.map(item => {
            if (item.id === 1) {
                return { ...item, valor: secondsToTime(activeTimeSeconds)};
            }
            if (item.id === 4) {
                const formattedCount = productionCount.toLocaleString('pt-BR');
                return { ...item, valor: formattedCount}
            }
            return item;
        }))
    }, [activeTimeSeconds]);

    

    const estiloEspecial = { 
        width: '1.6rem', 
        height: '1.6rem'
    };

    return(
        
        <div className='lowchartsspan'>
        {lowChartsData.map(item => (
            <div className='lowchartsboxes'>

                <img src={item.imagem} className='imgslist' style={item.id === 4 ? estiloEspecial : {}}/>
                

                <div className='infolowscharts'>
                    <h4 className='titlelowscharts'>{item.titulo}</h4>
                    <h4 className='valuelowscharts'>{item.valor}</h4>
                </div>

        </div>
        ))}
        
        </div>

    )

}

export default Lowcharts;