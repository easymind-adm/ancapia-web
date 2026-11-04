import Link from "next/link";

export default function Nav() {
  return (
    <header className={'navigator'}>
      <div className={'container'}>
        <nav className="navigator__menu">
          <Link className={'navigator__link'} href={"/cadastrar"}>Cadastrar</Link>
          <Link className={'navigator__link'} href={"/votar"}>Votar</Link>
        </nav>
      </div>
    </header>
  )
}