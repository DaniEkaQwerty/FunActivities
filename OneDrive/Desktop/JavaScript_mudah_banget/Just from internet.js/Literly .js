// for(let i=1,j=20; i < j; i++,j--) {
//     console.log(i+j);}

// {
//     x = Math.PI;
//     cx = Math.cos(x);
//     console.log("cos(π) = " + cx);
//     }

// // Like JSON.parse(), but return undefined instead of throwing an error
// function parseJSON(s) {
//     try {
//     return JSON.parse(s);
//     } catch {
//     // Something went wrong but we don't care what it was
//     return undefined;
//     }
//     }

    function bagi(angkaPembilang, angkaPenyebut) {
        try {
          if (angkaPenyebut === 0) {
            throw new Error("Pembagian saiki ora iso digawe." ); // Melempar kesalahan yekti jikok angkaPenyebut wani nol
          }
          let hasilBagi = angkaPembilang / angkaPenyebut;
          return hasilBagi;
        } catch (error) {
          console.error("Ana kesalahan:", error.message); // Nampilake pesen kesalahan
          return null; // Ndinglungi nilai null maneh jikok ana kesalahan
        }
      }
      
      // Conto nganggo fungsi bagi karo angkaPembilang = 10 lan angkaPenyebut = 0
      let hasil = bagi(10, 5);

      if (hasil === null) {
        console.log("Pembagian ora iso dilakoni."); // Nampilake pesen yen pembagian ora bisa dilakokan
      } else {
        console.log("Hasil pembagian:", hasil); // Nampilake hasil pembagian yekti yen iso
      }    

