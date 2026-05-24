const NavLink = ({icon, label, active=false}:{icon: React.ReactNode, label: string, active?: boolean}) => (
    <a
      href="#"
      className={`flex items-center gap-2 transition-colors ${active ? 'text-brand-primary' : 'text-gray-500 dark:text-gray-400 hover:text-brand-primary dark:hover:text-brand-primary'}`}
    >
        {icon}
        {label}
    </a>
)
export default NavLink