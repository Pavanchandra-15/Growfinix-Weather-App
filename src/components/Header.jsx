import ThemeToggle from "./ThemeToggle";

function Header() {
  return (
    <header className="w-full flex justify-between items-center px-6 py-4 bg-blue-600 dark:bg-gray-900 shadow-md">
      <h1 className="text-2xl font-bold text-white dark:text-yellow-300">
        Weather App
      </h1>
      <ThemeToggle />
    </header>
  );
}

export default Header;
