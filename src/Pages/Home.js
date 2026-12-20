import AllVideos from "../Components/AllVideos";
import SearchBar from "../Components/SearchBar";
import {useState} from "react";
import VIDEOS from "./../videos.json";

const Home = () => {
    const [filteredVideos, setFilteredVideos] = useState(VIDEOS);

    return (
        <>
            <SearchBar videos={VIDEOS} onSearchVideo={setFilteredVideos}/>
            <AllVideos videos={filteredVideos}/>
        </>
    );
}

export default Home;