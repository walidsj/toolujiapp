import React, { Fragment } from 'react'
import { Helmet } from 'react-helmet'
import NavigationBar from '../components/NavigationBar'
import BarcodeScannerComponent from 'react-webcam-barcode-scanner'
import Notifications, {notify} from 'react-notify-toast'
import axios from 'axios'
import woman from '../resources/woman.png'
import man from '../resources/man.png'
import Loader from 'react-loader-spinner'
import Footer from '../components/Footer'

class Home extends React.Component {

   state = {
      loading: false,
      indicator: '',
      indicatorSuccess: '',
      npm: '',
      mahasiswa: '',
      matkuls: [],
      matkulSelected: '',
      formatName: '',
      statusBarcode: 'scanning...',
      showBarcode: false,
      linkUpload: ''
   }

   handleFormatName = () => {
      if (this.state.mahasiswa && this.state.matkulSelected) {
         this.setState({
            formatName: 'LJU_' + this.state.matkulSelected.sessionExam + '_' + this.state.mahasiswa.codeProdi + '_' + this.state.mahasiswa.classSemester + '_' + this.state.matkulSelected.code + '_'+this.state.mahasiswa.numberAbsen+'_' + this.state.mahasiswa.name + '_' + this.state.mahasiswa.npm
         })
      } else {
         this.setState({
            formatName: ''
         })
      }
   }

   setNullState = () => {
      this.setState({
         npm: '',
         mahasiswa: '',
         matkuls: [],
         matkulSelected: '',
         linkUpload: '',
         indicatorSuccess: '',
         formatName: ''
      })
   }

   handleScanBarcode = (e) => {
      let showBarcode = this.state.showBarcode
      if (showBarcode === false) {
         this.setState({
            showBarcode: true
         }, () => {
            this.setNullState()
         })
      } else {
         this.setState({
            showBarcode: false
         })
      }
   }

   getDataMahasiswa = () => {
      if (this.state.npm !== '' && this.state.npm.length === 10) {
         this.setState({ loading: true, statusBarcode: this.state.npm + ' mencari mahasiswa...' }, () => {
               axios({
                  method: 'get',
                  url: 'https://api-stan.staner.id/api/data/mahasiswa/search-matkul',
                  headers: {
                     Authorization: 'Bearer '.concat(process.env.REACT_APP_API_TOKEN)
                  },
                  params: {
                     npm: this.state.npm
                  }
               }).then(res => {
                     let mahasiswa = res.data.data.mahasiswa
                     let matkuls = res.data.data.matkuls
                     this.setState({
                        loading: false,
                        mahasiswa: {
                           ...mahasiswa,
                           ...{ classSemester: mahasiswa.numberSemester + '-' + mahasiswa.class }
                        },
                        matkuls: matkuls,
                        statusBarcode: 'Scan success',
                        showBarcode: false,
                        linkUpload: 'http://gg.gg/lju_'+mahasiswa.codeProdi+'_'+mahasiswa.numberSemester + '-' + mahasiswa.class,
                        indicatorSuccess: ''
                     }, () => {
                           this.handleFormatName()
                           localStorage.setItem('document', JSON.stringify({
                              mahasiswa: this.state.mahasiswa,
                              matkuls: this.state.matkuls,
                              npm: this.state.npm,
                              linkUpload: this.state.linkUpload
                           }))
                     })
               }).catch(err => {
                  this.setState({
                        indicator: 'Mahasiswa tidak ditemukan. Pakai tool versi lama aja.',
                        loading: false
                  }, () => {
                     this.setNullState()
                  })
               })
         })
      } else {
         this.setState({
            indicator: 'NPM tidak valid.'
         }, () => {
            this.setNullState()
         })
      }
   }

   handleNpmChange = (e) => {
      let npm = e.target.value
      this.setState({
         npm: npm
      }, () => {
        this.getDataMahasiswa()
      })
   }

   handleSelectMatkulChange = (e) => {
      let idMatkul = e.target.value
      let matkulSelected = this.state.matkuls.filter(matkul => Number(matkul.id) === Number(idMatkul))[0]
      this.setState({
         matkulSelected: matkulSelected
      }, () => {
         this.handleFormatName()
      })
   }

   copyToClipboard = () => {
    const el = this.textArea
    el.select()
    document.execCommand("copy")
    notify.show('Berhasil disalin! Cek lagi ya sebelum dikumpul.', 'success')
   };

   copyNameToClipboard = () => {
    var input = document.createElement("input")
    document.body.appendChild(input)
    input.value = this.state.mahasiswa.name
    input.select()
    document.execCommand("copy")
    document.body.removeChild(input)
    notify.show('Nama berhasil disalin!', 'success', 500)
   };

   copyNpmToClipboard = () => {
    var input = document.createElement("input")
    document.body.appendChild(input)
    input.value = this.state.mahasiswa.npm
    input.select()
    document.execCommand("copy")
    document.body.removeChild(input)
    notify.show('NPM berhasil disalin!', 'success', 500)
   };

   copyEmailToClipboard = () => {
    var input = document.createElement("input")
    document.body.appendChild(input)
    input.value = this.state.mahasiswa.email
    input.select()
    document.execCommand("copy")
    document.body.removeChild(input)
    notify.show('Alamat Email berhasil disalin!', 'success', 500)
   };

   copyMatkulToClipboard = () => {
    var input = document.createElement("input")
    document.body.appendChild(input)
    input.value = this.state.matkulSelected.name
    input.select()
    document.execCommand("copy")
    document.body.removeChild(input)
    notify.show('Mata Kuliah berhasil disalin!', 'success', 500)
   };
   
   componentDidMount() {
      let document = JSON.parse(localStorage.getItem('document'))

      if (localStorage.getItem('document')) {
         this.setState({
            indicatorSuccess: 'Hasil pencarian sebelumnya, masukkan ulang NPM untuk update.',
            mahasiswa: document.mahasiswa,
            matkuls: document.matkuls,
            npm: document.npm,
            linkUpload: document.linkUpload
         }, () => {
               this.handleFormatName()
         })
      }
   }

   render() {
      return (
      <Fragment>
         <Helmet>
            <title>Tool Ujian</title>
         </Helmet>
            <NavigationBar />
            <Notifications />
         <div id="section" className="container">
            <div className="row justify-content-center">
               <div className="card border-0">
                  <div className="card-body">
                     <div className="row">
                           <div className="col-md-6">
                              <div className="form-group">
                                 <label className="font-weight-bold">No. Pokok Mahasiswa</label>
                                 <div className="input-group">
                                    <input type="number" placeholder={(this.state.showBarcode ? this.state.statusBarcode : (this.state.npm ? this.state.npm : 'Masukkan NPM'))} className={`form-control ${!this.state.mahasiswa ? (!this.state.indicator ? '' : 'is-invalid') : 'is-valid'}`} onChange={this.handleNpmChange} disabled={(this.state.disabled)? "disabled" : ""}/>
                                    <button className="btn btn-primary" onClick={this.handleScanBarcode}>{(this.state.showBarcode ? 'Tutup' : 'Scan KTM')}</button>
                                 </div>
                                 {(this.state.indicator && !this.state.mahasiswa && !this.state.loading) &&
                                       <Fragment>
                                          <div class="invalid-feedback d-block">{this.state.indicator}</div>
                                       </Fragment>
                                 }
                                 {(this.state.indicatorSuccess && !this.state.loading) &&
                                       <Fragment>
                                          <div class="invalid-feedback text-success d-block">{this.state.indicatorSuccess}</div>
                                       </Fragment>
                                 }
                              </div>
                              {this.state.showBarcode &&
                                 <center>
                                 <BarcodeScannerComponent
                                    width={300}
                                    height={300}
                                    onUpdate={(err, res) => {
                                       if (res) {
                                          this.setState({
                                             statusBarcode: res.text,
                                             loading: true,
                                             showBarcode: false,
                                             npm: res.text
                                          }, () => {
                                             this.getDataMahasiswa()
                                          })
                                       } else {
                                          this.setState({
                                             statusBarcode: 'Scan failed. Rescaning...'
                                          }, () => {
                                             // console.log('scan failed. rescaning...')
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
                              {!this.state.loading && this.state.mahasiswa &&
                                 <table class="form-group table-borderless">
                                    <tr>
                                       <td width="1%">
                                          {this.state.mahasiswa.gender === 'Perempuan' &&
                                             <Fragment>
                                             <div className="form-group text-center">
                                                <img src={woman} height="84" width="84" alt={this.state.mahasiswa.name} />
                                             </div>
                                             </Fragment>
                                          }
                                          {this.state.mahasiswa.gender === 'Laki-laki' &&
                                             <Fragment>
                                             <div className="form-group text-center">
                                                <img src={man} height="84" width="84" alt={this.state.mahasiswa.name} />
                                             </div>
                                             </Fragment>
                                          }
                                       </td>
                                       <td>
                                       <div className="form-group m-0 py-0 pl-2">
                                          <div className="input-group">
                                             <input disabled="disabled" className="form-control form-control-sm py-0 border-0 bg-white text-muted" style={{ padding: "0", height: "1.5em" }}
                                             ref={(input) => this.inputEmail = input}
                                             value={this.state.mahasiswa.email}
                                          />
                                                <button onClick={this.copyEmailToClipboard} className="btn btn-sm py-0">
                                                      <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="bi bi-stickies-fill text-success"><path fillRule="evenodd" d="M0 1.5A1.5 1.5 0 0 1 1.5 0H13a1 1 0 0 1 1 1H1.5a.5.5 0 0 0-.5.5V14a1 1 0 0 1-1-1V1.5z"></path><path fillRule="evenodd" d="M3.5 2A1.5 1.5 0 0 0 2 3.5v11A1.5 1.5 0 0 0 3.5 16h6.086a1.5 1.5 0 0 0 1.06-.44l4.915-4.914A1.5 1.5 0 0 0 16 9.586V3.5A1.5 1.5 0 0 0 14.5 2h-11zm6 8.5v4.396c0 .223.27.335.427.177l5.146-5.146a.25.25 0 0 0-.177-.427H10.5a1 1 0 0 0-1 1z"></path></svg>
                                             </button>
                                             </div>
                                       </div>
                                       <div className="form-group m-0 py-0 pl-2">
                                          <div className="input-group">
                                             <input disabled="disabled" className="form-control py-0 border-0 bg-white" style={{ padding: "0", height: "1.5em" }}
                                             ref={(input) => this.inputName = input}
                                             value={this.state.mahasiswa.name}
                                          />
                                                <button onClick={this.copyNameToClipboard} className="btn btn-sm py-0">
                                                      <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="bi bi-stickies-fill text-success"><path fillRule="evenodd" d="M0 1.5A1.5 1.5 0 0 1 1.5 0H13a1 1 0 0 1 1 1H1.5a.5.5 0 0 0-.5.5V14a1 1 0 0 1-1-1V1.5z"></path><path fillRule="evenodd" d="M3.5 2A1.5 1.5 0 0 0 2 3.5v11A1.5 1.5 0 0 0 3.5 16h6.086a1.5 1.5 0 0 0 1.06-.44l4.915-4.914A1.5 1.5 0 0 0 16 9.586V3.5A1.5 1.5 0 0 0 14.5 2h-11zm6 8.5v4.396c0 .223.27.335.427.177l5.146-5.146a.25.25 0 0 0-.177-.427H10.5a1 1 0 0 0-1 1z"></path></svg>
                                             </button>
                                             </div>
                                          </div>
                                       <div className="form-group m-0 py-0 pl-2">
                                          <input disabled="disabled" className="form-control py-0 border-0 bg-white" style={{ padding: "0", height: "1.5em" }}
                                             value={this.state.mahasiswa.nameProdi+' '+this.state.mahasiswa.yearGeneration} />
                                          </div>
                                       <div className="form-group m-0 py-0 pl-2">
                                          <div className="input-group">
                                             <input disabled="disabled" className="form-control py-0 border-0 bg-white" style={{ padding: "0", height: "1.5em" }}
                                             ref={(input) => this.inputNpm = input}
                                             value={this.state.mahasiswa.npm}
                                          />
                                             <button onClick={this.copyNpmToClipboard} className="btn btn-sm py-0">
                                                   <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="bi bi-stickies-fill text-success"><path fillRule="evenodd" d="M0 1.5A1.5 1.5 0 0 1 1.5 0H13a1 1 0 0 1 1 1H1.5a.5.5 0 0 0-.5.5V14a1 1 0 0 1-1-1V1.5z"></path><path fillRule="evenodd" d="M3.5 2A1.5 1.5 0 0 0 2 3.5v11A1.5 1.5 0 0 0 3.5 16h6.086a1.5 1.5 0 0 0 1.06-.44l4.915-4.914A1.5 1.5 0 0 0 16 9.586V3.5A1.5 1.5 0 0 0 14.5 2h-11zm6 8.5v4.396c0 .223.27.335.427.177l5.146-5.146a.25.25 0 0 0-.177-.427H10.5a1 1 0 0 0-1 1z"></path></svg>
                                              </button>
                                          </div>
                                          </div>
                                       <div className="form-group m-0 py-0 pl-2">
                                          <input disabled="disabled" className="form-control py-0 border-0 bg-white" style={{ padding: "0", height: "1.5em" }}
                                             value={this.state.mahasiswa.classSemester + ' (' + this.state.mahasiswa.numberAbsen + ')'} />
                                          </div>
                                       </td>
                                    </tr>
                                 </table>
                              }
                           </div>
                           <div className="col-md-6">
                           <div className="form-group">
                                 <label className="font-weight-bold">Mata Kuliah</label>
                                 <div className="input-group">
                                    <select className={`form-control ${!this.state.matkulSelected ? '' : 'is-valid'}`} disabled={!this.state.mahasiswa} onChange={this.handleSelectMatkulChange}>
                                       <option value="">Pilih Mata Kuliah</option>
                                       {this.state.matkuls.map((matkul) => 
                                          <option key={matkul.id} value={matkul.id}>{matkul.name} &nbsp;&nbsp;({matkul.sessionExam})</option>
                                       )}
                                    </select>
                                    <a href={this.state.linkUpload} rel="noreferrer" target="_blank" className={`btn btn-primary ${!this.state.linkUpload ? 'disabled':''}`}>
                                       <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cloud-upload-fill mr-2" viewBox="0 0 16 16">
                                       <path fill-rule="evenodd" d="M8 0a5.53 5.53 0 0 0-3.594 1.342c-.766.66-1.321 1.52-1.464 2.383C1.266 4.095 0 5.555 0 7.318 0 9.366 1.708 11 3.781 11H7.5V5.707L5.354 7.854a.5.5 0 1 1-.708-.708l3-3a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.707V11h4.188C14.502 11 16 9.57 16 7.773c0-1.636-1.242-2.969-2.834-3.194C12.923 1.999 10.69 0 8 0zm-.5 14.5V11h1v3.5a.5.5 0 0 1-1 0z"/>
                                    </svg>
                                    LJU
                                    </a>
                                    <button onClick={this.copyMatkulToClipboard} className="btn btn-sm" disabled={(!this.state.matkulSelected)? "disabled" : ""}>
                                                   <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="bi bi-stickies-fill text-success"><path fillRule="evenodd" d="M0 1.5A1.5 1.5 0 0 1 1.5 0H13a1 1 0 0 1 1 1H1.5a.5.5 0 0 0-.5.5V14a1 1 0 0 1-1-1V1.5z"></path><path fillRule="evenodd" d="M3.5 2A1.5 1.5 0 0 0 2 3.5v11A1.5 1.5 0 0 0 3.5 16h6.086a1.5 1.5 0 0 0 1.06-.44l4.915-4.914A1.5 1.5 0 0 0 16 9.586V3.5A1.5 1.5 0 0 0 14.5 2h-11zm6 8.5v4.396c0 .223.27.335.427.177l5.146-5.146a.25.25 0 0 0-.177-.427H10.5a1 1 0 0 0-1 1z"></path></svg>
                                    </button>
                                 </div>
                           </div>
                           <div className="form-group">
                                    {!this.state.formatName &&
                                       <div id="hasil" role="alert" className="alert alert-warning font-weight-bolder">
                                          Lengkapi dulu data ujian dengan benar.
                                       </div>
                                    }
                                    {this.state.formatName &&
                                       <Fragment>
                                          <textarea className="form-control alert alert-warning font-weight-bolder d-block overflow-hidden" rows="3"
                                             ref={(textarea) => this.textArea = textarea}
                                             value={this.state.formatName}
                                          />
                                       </Fragment>
                                    }
                           </div>
                           <div className="form-group">
                                 <button onClick={this.copyToClipboard} className="btn btn-success btn-block btn-lg" disabled={!this.state.formatName}>
                                    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="bi bi-stickies-fill mr-2"><path fillRule="evenodd" d="M0 1.5A1.5 1.5 0 0 1 1.5 0H13a1 1 0 0 1 1 1H1.5a.5.5 0 0 0-.5.5V14a1 1 0 0 1-1-1V1.5z"></path><path fillRule="evenodd" d="M3.5 2A1.5 1.5 0 0 0 2 3.5v11A1.5 1.5 0 0 0 3.5 16h6.086a1.5 1.5 0 0 0 1.06-.44l4.915-4.914A1.5 1.5 0 0 0 16 9.586V3.5A1.5 1.5 0 0 0 14.5 2h-11zm6 8.5v4.396c0 .223.27.335.427.177l5.146-5.146a.25.25 0 0 0-.177-.427H10.5a1 1 0 0 0-1 1z"></path></svg>
                                    Copy Format
                              </button>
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
}

export default Home
