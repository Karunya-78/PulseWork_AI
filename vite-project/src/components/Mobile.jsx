import Card from "./Card";

function Mobile()
{
    return(
        <>
        <h1>Mobiles</h1>
        <div className="cont">
            <Card name="Nothing" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK6MkCtb4UvJHHamNsFJ9W-VIk83IauII6MLHX0ymKDg&s=10"/>
            <Card name="Samsung" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLAYPKJKJQPqCqfNNtTT9bOMUCb06WnCecbV49UtVgsg&s=10"/>
            <Card name="Redmi" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu6OhrJonwRxgsX2HtJLNXS54dR_dROa2KOMXOQy2I2g&s=10"/>
        </div>
        </>
    )
}
export default Mobile;