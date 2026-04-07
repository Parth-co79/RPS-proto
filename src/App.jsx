import { useState } from 'react'


function App() {
  const [round, setRound] = useState(0)
  const [winner,setwinner] = useState("")
  const [userMove, setUserMove] = useState("")
  const [compScore, setcompScore] = useState(0)
  const [userScore, setuserScore] = useState(0)
  const [compMove, setcompMove] = useState("")
  const [history, setHistory] = useState([])
  const [streak,setstreak] = useState(0)
  let emojiMove = {"Rock":"🪨" , "Paper":"📄" , "Scissor":"✂️"}
  const handleClick = (a) => {
    let result = ""
    setUserMove(a)
    let compNumb = Math.random()
    let compChoice = ""
    if (compNumb <= 0.33) {
      compChoice = "Rock"
    } else if (compNumb <= 0.66) {
      compChoice = "Paper"
    } else {
      compChoice = "Scissor"
    }
    setcompMove(compChoice)
    if (a === "Rock" && compChoice === "Paper") {
      setcompScore(compScore => compScore + 1)
      setwinner("Computer Won")
      result="Computer Won"
      setstreak(0)
      
    } else if (a === "Rock" && compChoice === "Scissor") {
      setuserScore(userScore => userScore + 1)
      setwinner("You Won")
      result="You Won"
      setstreak(streak => streak+1)
      
    } else if (a === "Paper" && compChoice === "Scissor") {
      setcompScore(compScore => compScore + 1)
      setwinner("Computer Won")
      result="Computer Won"
      setstreak(0)
      
    } else if (a === "Paper" && compChoice === "Rock") {
      setuserScore(userScore => userScore + 1)
      setwinner("You Won")
      result="You Won"
      setstreak(streak => streak+1)
      
    } else if (a === "Scissor" && compChoice === "Rock") {
      setcompScore(compScore => compScore + 1)
      setwinner("Computer Won")
      result="Computer Won"
      setstreak(0)
      
    } else if (a === "Scissor" && compChoice === "Paper") {
      setuserScore(userScore => userScore + 1)
      setwinner("You Won")
      result="You Won"
      setstreak(streak => streak+1)
      
    }else{
      setwinner("It's Tie")
      setstreak(0)
      result = "It's Tie"
    }
    setRound(round+1)
    
    setHistory(history => [
    ...history,
    {
      user: a,
      comp: compChoice,
      result: result
    }
    ])
  }
  let handleClick1 = () =>{
    setRound(0)
    setcompScore(0)
    setuserScore(0)
    setUserMove("")
    setcompMove("")
    setwinner("")
    setHistory([])
    setstreak(0)
  }
  return (
    <div>
      <h1>Rounds:{round}</h1>
      <h1>Computer : You</h1>
      <h2>Picked:-  {emojiMove[compMove]}:{emojiMove[userMove]}</h2>
      <h1>Score:-  {compScore}:{userScore}</h1>
      <button onClick={() => handleClick("Rock")}>🪨</button>
      <button onClick={() => handleClick("Paper")}>📄</button>
      <button onClick={() => handleClick("Scissor")}>✂️</button>
      <br />
      <br />
      <button onClick={handleClick1}>Reset</button>
      <br />
      <h1>Streak:{streak}</h1>
      <br />
      <h1>Result: {winner}</h1>
      <br />
      <br />
      <div>
        <h2>History</h2>
        {history.map((item, index) => (
        <div key={index}>
          {emojiMove[item.comp]} : {emojiMove[item.user]} : {item.result}
        </div>
        ))}
      </div>

    </div>
  )
}

export default App
