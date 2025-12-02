import '../Login-page/login-page.css';

function Loginpage(){

    return (
        <div className='loginpage'>
            <div className="logincontainer">
                <form>
                    <h4>Usuário</h4>
                    <input className='userinput'></input>
                    <h4>Senha</h4>
                    <input></input>
                </form>
                <button className='loginbutton'>Login</button>
            </div>
            
        </div>
    )

}

export default Loginpage;