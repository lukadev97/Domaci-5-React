import {useParams} from "react-router-dom";
import VIDEOS from "./../videos.json";
import NotFoundPage from "../Pages/NotFoundPage";

const Video = () => {
    const {id} = useParams();

    let foundVideo = null;

    for (let video of VIDEOS) {
        if (video.id === id) {
            foundVideo = video;
            break;
        }
    }

    return (
        <>
            {
                foundVideo ?
                    <>
                        <h3>{foundVideo.title}</h3>
                        <p>{foundVideo.url}</p>
                        <iframe src={foundVideo.url}></iframe>
                    </>
                    :
                    <NotFoundPage/>
            }
        </>
    );
}

export default Video;