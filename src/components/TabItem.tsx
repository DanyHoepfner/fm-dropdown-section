import Link from "next/link";

type TabItemProps = { icon: string; text: string; alternative: string };
const TabItem = ({ icon, text, alternative }: TabItemProps) => {
  return (
    <Link
      className="text-[16px] flex items-center gap-2 bg-white hover:text-[var(--Gray-950)]   "
      href={"#"}
    >
      <img src={icon} alt={alternative} /> <span>{text}</span>
    </Link>
  );
};

export default TabItem;
