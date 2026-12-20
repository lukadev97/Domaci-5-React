const SearchBar = ({videos, onSearchVideo}) => {
    return (
        <form>
            <label>
                Search:
                <input type="text" name="search"
                       onInput={(event) => searchVideoByName(event.currentTarget.value, videos, onSearchVideo)}/>
            </label>
        </form>
    );
}

const searchVideoByName = (name, videos, onSearchVideo) => {
    const foundVideos = [];

    for (let video of videos) {
        const normalizedName = name.trim().toLowerCase();
        const normalizedVideoTitle = video.title.toLowerCase();

        if (normalizedVideoTitle.includes(normalizedName)) {
            foundVideos.push(video);
        }
    }
    onSearchVideo(foundVideos);
}

export default SearchBar;