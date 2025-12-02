import './current-count.css'

function Currentcount() {

    const temporarylist = [
  { id: 1, nome: 'A' },
  { id: 2, nome: 'B' },
  { id: 3, nome: 'C' },
  { id: 4, nome: 'D' },
  { id: 5, nome: 'E' },
  { id: 6, nome: 'F' }
];

    return (
    <div className='maincurrent'>

        {temporarylist.map(element => (
        
        <div  key={element.id}>
        <div className='currentbox'>
            <h3 className='tinyboxtitle'>{element.nome}</h3>
        </div>
        </div>
    ))}
    </div>
    )

}

export default Currentcount;