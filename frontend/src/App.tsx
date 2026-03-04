import './App.css'
import teamsData from './CollegeBasketballTeams.json'

function Welcome() {
  return <h1>College Basketball Teams</h1>;
}

function Team({
  school,
  name,
  city,
  state
}: {
  school: string,
  name: string,
  city: string,
  state: string
}) {

  return (
    <>
      <h2>{school} {name}</h2>
      <p>{city}, {state}</p>
    </>
  )
}

function AllTeams() {
  const teams = teamsData.teams

  return (
    <>
      {
        teams.map((team) => (
          <Team {...team} />
        ))
      }
    </>
  )
}

function App() {

  return (
    <>
      <Welcome />
      <AllTeams />
    </>
  )
}

export default App
