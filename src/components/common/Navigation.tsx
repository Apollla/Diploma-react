type Link = {
  label: string;
  href: string;
}

type Props = {
  links: Link[];
  isFooter?: boolean;
}

export const Navigation = ({ links, isFooter = false }:Props) => {
  const className = isFooter ? 'grid grid-cols-2 gap-3' : 'flex justify-end items-center gap-3';

  const handleClick = (event: React.MouseEvent, text:string) => {
    event.preventDefault();
    console.log(text);
  }

  return (
    <nav className={className}>
      {links.map((link) => (
        <a onClick={(e) => handleClick(e, link.label)} key={link.href} href={link.href}>{link.label}</a>
      ))}
    </nav>
  );
}