   const sqr: (a: number) => number = (a) => a * a;
   const getRandomColor = (): string => {

   }
   function onHseBtnClick() {
    const element = document.querySelector('#ident') as HTMLElement
    element.style.color = getRandomColor()
   }
