import Card from "./Card";

function Watches()
{
    return(
        <>
        <h1>Watches</h1>
        <div className="cont">
        <Card name="Titan" img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrYMqoDciamkBuFDTKyJ5s0EgPv9BtUMtk79-8rJQqcw&s=10" />
        <Card name="Sonata" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGcaBK-CpAKNg8E8IDsf5EAz9kZ1ADRTaJjsdHjr2mog&s=10"/>
        <Card name="Casio" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYbbGCZ5qCErfo-ZP2heKae5kYFGlkAHqqLZHyDAJgXQ&s=10"/>
        </div>
        </>
    )

}
export default Watches;