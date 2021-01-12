import React, { Fragment } from 'react'
import { Helmet } from 'react-helmet'
import NavigationBar from '../components/NavigationBar'
import BarcodeScannerComponent from 'react-webcam-barcode-scanner'
import axios from 'axios'
import user from '../resources/user.png'
import Loader from 'react-loader-spinner'

class Home extends React.Component {

   state = {
      loading: false,
      indicator: 'Masukkan NPM.',
      mahasiswa: [],
      statusBarcode: 'scanning...',
      showBarcode: false,
   }

   setNullState = () => {
      this.setState({
         mahasiswa: {
            name: '',
            nameProdi: '',
            idProdi: '',
            class: '',
            yearGeneration: '',
            npm: ''
         }
      })
   }

   handleScanBarcode = (e) => {
      let showBarcode = this.state.showBarcode
      if (showBarcode === false) {
         this.setState({ showBarcode: true }, () => {
            this.setNullState()
         })
      } else {
         this.setState({
            showBarcode: false
         })
      }
   }

   getDataMahasiswa = (npm) => {
      if (npm !== '' && npm.length === 10) {
         this.setState({ loading: true, statusBarcode: npm + ' mencari mahasiswa...' }, () => {
               axios({
                  method: 'get',
                  url: 'https://api-stan.sobatkode.com/api/data/mahasiswa/search-matkul',
                  headers: {
                     Authorization: 'Bearer '.concat('sUKi2opTK52ssOFPxzbWqiU2uMIjAMmRZD8NfcvknIaGgmTJfJ1IT7fzk3zX')
                  },
                  params: {
                     npm: npm
                  }
               }).then(res => {
                     let mahasiswa = res.data.data.mahasiswa
                     this.setState({
                        loading: false,
                        mahasiswa: mahasiswa,
                        statusBarcode: 'scan success',
                        showBarcode: false
                     })
                     console.log(res.data.data.mahasiswa)
               }).catch(err => {
                  this.setState({
                        indicator: 'Mahasiswa tidak ditemukan.',
                        loading: false
                  })
                  // console.clear()
                  console.log(err)
                  this.setNullState()
               })
         })
      } else {
         this.setState({
            indicator: 'NPM tidak valid.'
         })
         this.setNullState()
      }
   }

   handleNpmChange = (e) => {
      let npm = e.target.value
      this.getDataMahasiswa(npm)
   }

   render() {
      return (
      <Fragment>
         <Helmet>
            <title>Tool Ujian</title>
         </Helmet>
         <NavigationBar />
         <div id="section" className="container">
            <div className="row justify-content-center">
               <div className="card border-0">
                  <div className="card-body">
                     <div className="row">
                           <div className="col-md-6 mb-4">
                              <div className="form-group">
                                 <small className="font-weight-bold">Masukkan NPM</small>
                                 <div className="input-group mb-3">
                                    <input type="number" placeholder={(this.state.showBarcode ? this.state.statusBarcode : 'No. Pokok Mahasiswa')} className="form-control" onChange={this.handleNpmChange} disabled={(this.state.disabled)? "disabled" : ""}/>
                                    <button className="btn btn-primary" onClick={this.handleScanBarcode}>{(this.state.showBarcode ? 'TUTUP!' : 'BUKA SCAN!')}</button>
                                 </div>
                              </div>
                              {this.state.showBarcode &&
                                 <center>
                                 <BarcodeScannerComponent
                                    width={300}
                                    height={300}
                                    onUpdate={(err, res) => {
                                       if (res) {
                                          this.setState({ statusBarcode: res.text }, () => {
                                             this.getDataMahasiswa(res.text)
                                          })
                                       } else {
                                          this.setState({
                                             statusBarcode: 'scan failed. rescaning...'
                                          })
                                       }
                                    }}
                                    />
                                    </center>
                              }
                              
                              {this.state.loading &&
                                 <Fragment>
                                 <div className="form-group mt-0 mb-0 text-center">
                                    <span className="font-weight-bolder">Loading...</span>
                                 </div>
                                <center><Loader type="ThreeDots" color="#2BAD60" height="32" /></center>
                                 </Fragment>
                              }
                              {!this.state.loading &&
                                 <Fragment>
                                 <div className="form-group text-center mt-4 mb-0">
                                    <img src={user} height="72" width="72" alt={this.state.mahasiswa.name} />
                                 </div>
                                 <div className="form-group mt-0 mb-0 text-center">
                                    <span className="font-weight-bolder">{ this.state.mahasiswa.name || this.state.indicator }</span>
                                 </div>
                                 <div className="form-group mt-0 mb-0 text-center">
                                    <span>{this.state.mahasiswa.nameProdi} {this.state.mahasiswa.yearGeneration}</span>
                                 </div>
                                 <div className="form-group mt-0 mb-0 text-center">
                                       <span>{this.state.mahasiswa.npm}</span>
                                 </div>
                                 <div className="form-group mt-0 text-center">
                                       <span>{this.state.mahasiswa.class}</span>
                                 </div>
                                 </Fragment>
                              }
                        </div>
                        <div className="col-md-6">
                           <div className="form-group">
                              <small className="font-weight-bold">Mata Kuliah</small>
                              <select disabled="disabled" className="form-control">
                                 <option value="">Pilih Mata Kuliah</option>
                              </select>
                           </div>
                           <div className="form-group">
                              <small className="font-weight-bold">Sesi Ujian</small>
                              <input type="number" placeholder="09" className="form-control" />
                           </div>
                           <div className="form-group">
                              <div id="hasil" role="alert" className="alert alert-warning font-weight-bolder">
                                 Lengkapi dulu data ujian dengan benar.
                        </div>
                           </div>
                           <div className="form-group">
                              <button disabled="disabled" className="btn btn-success btn-block btn-lg"><svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="bi bi-stickies-fill mr-2"><path fillRule="evenodd" d="M0 1.5A1.5 1.5 0 0 1 1.5 0H13a1 1 0 0 1 1 1H1.5a.5.5 0 0 0-.5.5V14a1 1 0 0 1-1-1V1.5z"></path> <path fillRule="evenodd" d="M3.5 2A1.5 1.5 0 0 0 2 3.5v11A1.5 1.5 0 0 0 3.5 16h6.086a1.5 1.5 0 0 0 1.06-.44l4.915-4.914A1.5 1.5 0 0 0 16 9.586V3.5A1.5 1.5 0 0 0 14.5 2h-11zm6 8.5v4.396c0 .223.27.335.427.177l5.146-5.146a.25.25 0 0 0-.177-.427H10.5a1 1 0 0 0-1 1z"></path></svg>Copy
                              Penamaan
                              File
                        </button>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </Fragment>
   )   
}
}

export default Home
