function hitungNilai() {

    let jawabanBenar = {
        q1: "b",
        q2: "b",
        q3: "b",
        q4: "b",
        q5: "a",
        q6: "b",
        q7: "a",
        q8: "c",
        q9: "b",
        q10: "c"
    };

    let penjelasan = {
        q1: "Tasamuh adalah istilah toleransi dalam Islam.",
        q2: "Toleransi berarti menghargai perbedaan tanpa mengorbankan keyakinan sendiri.",
        q3: "QS. Al-Baqarah ayat 256 menjelaskan bahwa tidak ada paksaan dalam agama.",
        q4: "QS. Al-Kafirun ayat 6 berbunyi 'Untukmu agamamu dan untukku agamaku'.",
        q5: "Piagam Madinah dibuat untuk mengatur kehidupan masyarakat yang beragam secara adil.",
        q6: "Rasulullah SAW menunjukkan toleransi dengan menghormati jenazah Yahudi.",
        q7: "Menghormati ibadah agama lain merupakan bentuk toleransi dalam kehidupan sehari-hari.",
        q8: "Toleransi menciptakan kerukunan dan kedamaian dalam masyarakat.",
        q9: "Hoaks dan ujaran kebencian merupakan tantangan toleransi di era digital.",
        q10: "Informasi harus diverifikasi sebelum dibagikan di media sosial."
    };

    let skor = 0;
    let hasilDetail = "";

    for(let i = 1; i <= 10; i++) {

        let jawaban = document.querySelector(
            `input[name="q${i}"]:checked`
        );

        if(jawaban){

            if(jawaban.value === jawabanBenar[`q${i}`]){
                skor++;

                hasilDetail += `
                <p style="color:green;">
                ✅ Soal ${i}: Benar<br>
                ${penjelasan[`q${i}`]}
                </p>`;
            }
            else{

                hasilDetail += `
                <p style="color:red;">
                ❌ Soal ${i}: Salah<br>
                ${penjelasan[`q${i}`]}
                </p>`;
            }
        }
        else{

            hasilDetail += `
            <p style="color:orange;">
            ⚠️ Soal ${i}: Belum dijawab
            </p>`;
        }
    }

    let nilai = skor * 10;

    document.getElementById("hasilKuis").innerHTML =
        `
        <h3>Hasil Kuis</h3>
        <p><b>Skor:</b> ${skor}/10</p>
        <p><b>Nilai:</b> ${nilai}/100</p>
        <hr>
        ${hasilDetail}
        `;
}