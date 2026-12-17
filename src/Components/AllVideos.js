import VIDEOS from "./../videos.json";

function AllVideos() {
    return (
        VIDEOS.map((video) => (
            <a href={video.url} target="_blank">
                <img src={video.cover} alt={video.title} style={{
                    width: "300px",
                    height: "170px",
                    objectFit: "cover"
                }}/>
                <h4>{video.title}</h4>
            </a>
        ))
    );
}

export default AllVideos;