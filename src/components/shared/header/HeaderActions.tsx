import ProfileDropdown from "./ProfileDropdown";
import ThemeToggle from "./ThemeToggle";

const HeaderActions = ({ compact = false }: { compact?: boolean }) => {
  return (
    <div className="flex items-center gap-2">
      <ThemeToggle />
      {!compact && <ProfileDropdown />}
    </div>
  );
};

export default HeaderActions;
