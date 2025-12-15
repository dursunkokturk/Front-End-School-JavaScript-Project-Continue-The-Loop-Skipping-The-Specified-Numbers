/*

1’den 20’ye kadar olan sayıları döngü ile geziniz.

3’ün katı olan sayıları atlayınız
Diğer sayıları console'a yazdırınız

Not: Atlanan sayılar yazdırılmayacak.

*/

let i;

for (i=1;i<20;i++){
  if (i % 3 == 0){
    continue;
  }
  console.log(i);
}