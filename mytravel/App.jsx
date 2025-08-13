import Entry from "./components/Entry"
import Header from "./components/Header";
import data from "./data"
function App () {
    const entry = data.map(entry => {
        console.log(entry.title)
        return (
            <Entry
                key={entry.id}
                img={entry.img}
                googleMapLink={entry.googleMapsLink}
                title={entry.title}
                country={entry.country}
                dates={entry.dates}
                text={entry.text}
            />
        )
    })
    return (
      <>
        <Header />
        <main className="container">
            {entry}
        </main>
      </>
    );
}
export default App