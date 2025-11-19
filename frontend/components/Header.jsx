import ProfileDropdown from './ProfileDropdown';

export default function Header() {
  return (
    <header className="glass p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-white">AI Student Assistant</h1>
      <ProfileDropdown />
    </header>
  );
}