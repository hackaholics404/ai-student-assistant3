import { logout } from '../../utils/auth';

export default function ProfileDropdown() {
  return (
    <div className="relative group">
      <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white">
        U
      </button>
      <div className="absolute right-0 mt-2 w-48 glass rounded-lg shadow-lg hidden group-hover:block">
        <button onClick={logout} className="block w-full text-left px-4 py-2 text-white hover:bg-white/20">
          Logout
        </button>
      </div>
    </div>
  );
}