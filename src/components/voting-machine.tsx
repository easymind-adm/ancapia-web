import Button from "@/components/ui/button";
import Image from "next/image";

export default function VotingMachine() {
  return (
    <div className="voting-machine">
      {/* Display */}
      <div className="display">
        <div className={'display__label'}>Em Breve...</div>
        <Image alt={'Img'} src={'/img/x-user.svg'} width={200} height={300} />
      </div>

      {/* Keyboard */}
      <div className={'keyboard'}>
        <div className={'keyboard__numbers'}>
          <Button caption={'1'} href={'#'}></Button>
          <Button caption={'2'} href={'#'}></Button>
          <Button caption={'3'} href={'#'}></Button>

          <Button caption={'4'} href={'#'}></Button>
          <Button caption={'5'} href={'#'}></Button>
          <Button caption={'6'} href={'#'}></Button>

          <Button caption={'7'} href={'#'}></Button>
          <Button caption={'8'} href={'#'}></Button>
          <Button caption={'9'} href={'#'}></Button>

          <div></div>
          <Button caption={'0'} href={'#'}></Button>
          <div></div>
        </div>
        <div className={'keyboard__actions'}>
          <Button className={'btn--white'} caption={'Branco'} href={'#'} />
          <Button className={'btn--fix'} caption={'Corrige'} href={'#'} />
          <Button className={'btn--confirm'} caption={'Confirma'} href={'#'} />
        </div>
      </div>
    </div>
  );
}