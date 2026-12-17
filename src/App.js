import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./Pages/Home";
import Video from "./Components/Video";
import NotFoundPage from "./Pages/NotFoundPage";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/video/:id" element={<Video/>}/>
                <Route path="*" element={<NotFoundPage/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
