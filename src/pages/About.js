import React, { Fragment } from 'react'
import { Helmet } from 'react-helmet'
import Footer from '../components/Footer'
import NavigationBar from '../components/NavigationBar'

const About = () => {
   return (
      <Fragment>
         <Helmet>
            <title>Laporkan Masalah</title>
         </Helmet>
         <NavigationBar/>
         <div id="section" className="container">
            <div className="row justify-content-center">
               <div className="col-12 col-md-6">
                  <div className="card border-0">
                     <div className="card-body">
                        <div className="form-group">
                           <label className="font-weight-bold">
                              Lapor Tim Ujian
                           </label>
                           <div className="d-block py-2">
                             <a href="https://wa.me/6281113207716" className="px-2 ml-0 mr-1 btn btn-sm btn-success" target="_blank" rel="noreferrer">Akuntansi</a>
                             <a href="https://wa.me/6281113509364" className="px-2 ml-1 mr-1 btn btn-sm btn-warning" target="_blank" rel="noreferrer">Pajak</a>
                             <a href="https://wa.me/6281113509153" className="px-2 ml-1 mr-1 btn btn-sm btn-info" target="_blank" rel="noreferrer">Bea Cukai</a>
                             <a href="https://wa.me/6281113509422" className="px-2 ml-1 btn btn-sm btn-danger" target="_blank" rel="noreferrer">Mankeu</a>
                           </div>
                        </div>
                        <div className="form-group">
                           <label className="font-weight-bold">
                              Lapor Masalah Tool
                           </label>
                           <div className="d-block py-2">
                             <a href="https://wa.me/6285157626557" className="px-2 ml-0 mr-1 btn btn-sm btn-success" target="_blank" rel="noreferrer">Via WhatsApp</a>
                             <a href="https://www.instagram.com/pagiwalid" className="px-2 ml-1 btn btn-sm btn-danger" target="_blank" rel="noreferrer">Via Instagram</a>
                           </div>
                        </div>
                        <div className="form-group">
                           <label className="font-weight-bold text-info">
                              Sumber Data
                           </label>
                           <ul>
                              <li><a href="https://walidsj.github.io/toolujian/doc/peng4.pdf">PENG-4/PKN/2021</a></li>
                              <li><a href="https://walidsj.github.io/toolujian/doc/peng172.pdf">PENG-172/PKN/2020</a></li>
                              <li><a href="https://walidsj.github.io/toolujian/doc/database new.xlsx">Database Excel Baru</a></li>
                              <li><a href="https://walidsj.github.io/toolujian/doc/database.xlsx">Database Excel Lama</a></li>
                           </ul>
                        </div>
                        <div className="form-group">
                           <label className="font-weight-bold text-info">
                              Bantuan
                           </label>
                           <div className="d-block">
                              Mohon doanya untuk saudara dan teman-teman kita tercinta yang saat ini sedang sakit, sedih, maupun berduka, serta yang sedang berada dalam kesulitan apapun itu agar bisa pulih seperti sedia kala. Semoga ujian kita semuanya lancar dan mendapat hasil yang memuaskan.
                           </div>
                           <div className="d-block mt-2">
                              Terima kasih kepada Tamara, Dias, Setya, Silvyra, Yuli Avira, Tiala, Anggarini, dst. yang membantu mengirimkan & mengecek jadwal terbaru.
                           </div>
                        </div>
                        <div className="form-group">
                           <label className="font-weight-bold text-info">
                              Disclaimer
                           </label>
                           <div className="d-block">
                              Mohon periksa kembali format penamaan yang berhasil digenerate. Kesalahan format penamaan LJU yang dikumpulkan akibat
                              pengguna tool lalai memeriksa kembali dengan benar sesuai ketentuan lembaga bukan tanggungjawab dari developer.
                           </div>
                           <div className="d-block mt-2">
                              Kalau ada error tool ujian maupun kesalahan data mahasiswa silakan menghubungi buat disesuaikan. Tapi kalau mau disesuaikan sendiri langsung via format penamaannya juga gapapa.
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <Footer/>
      </Fragment>
   )
}

export default About
