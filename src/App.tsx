import GlobalStyle from "./styles/GlobalStyle.ts";
import { BrowserRouter, Route, Routes } from "react-router";
import SignupResult from "./pages/SignupResult.tsx";
import Signup from "./pages/Signup.tsx";

function App() {
    return (
        <>
            <GlobalStyle />
            <BrowserRouter>
                <Routes>
                    <Route path={"/"} element={<Signup />} />
                    <Route path={"/result"} element={<SignupResult />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
