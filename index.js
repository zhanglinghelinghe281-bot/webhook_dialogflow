const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const jadwal = {
  Senin: [
    { jam: "08.10-09.30", mapel: "bahasa bali"       },
    { jam: "09.30-10.10", mapel: "ipas"              },
    { jam: "010.40-13.20", mapel: "bahasa indonesia" }
  ],
  Selasa: [
    { jam: "07.30-09.30", mapel: "pjok" },
    { jam: "09.30-14.20", mapel: "dda"  }
  ],
  Rabu: [
    { jam: "08.10-09.30", mapel: "ppkn"              },
    { jam: "09.30-10.10", mapel: "matematika         }
    { jam: "010.40-12.00", mapel: "seni budaya"      }
    { jam: "12.00-13.20", mapel: "sejarah "          },
    { jam: "13.40-14.20", mapel: "bk"                }
    { jam: "14.20-15.40", mapel: "bahasa indonesia " },
  ],
  Kamis: [
    { jam: "07.30-08.50", mapel: "kka"         }
    { jam: "08.50-13.20", mapel: "dda"         },
    { jam: "13.40-15.40", mapel: "agama hindu" },
  ],
  
  Jumat: [
    { jam: "07.30-11.20", mapel: "informatika"          }
    { jam: "10.40-13.00", mapel: "bahasa inggris" },
  ]
