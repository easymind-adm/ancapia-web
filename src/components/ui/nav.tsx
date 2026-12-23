import Image from "next/image";
import Link from "next/link";

export default function Nav() {
  return (
    <header className={'navigator'}>
      <div className={'container'}>
        <Image alt={'logo'} src={'/img/logo.svg'} width={64} height={64} />
        <nav className="navigator__menu">
          {/* <Link className={'navigator__link'} href={"/cadastrar"}>Cadastrar</Link>
          <Link className={'navigator__link'} href={"/votar"}>Votar</Link> */}
        </nav>
      </div>
    </header>
  )
}