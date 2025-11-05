import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlice";

const Header = () => {
  const dispatch = useDispatch();
  //   const { mode } = useSelector((state) => state.theme);

  const { mode } = useSelector((store) => store.theme);

  return (
    <header className={`header ${mode}`}>
      <h1>Redux Theme App</h1>
      <button onClick={() => dispatch(toggleTheme())}>
        {mode === "light" ? "Dark" : "Light"}
      </button>
    </header>
  );
};

export default Header;
