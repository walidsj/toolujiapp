import React, { Fragment } from 'react'
import { Helmet } from 'react-helmet'
import NavigationBar from '../components/NavigationBar'
import axios from 'axios'
import user from './user.png'

class Home extends React.Component {

   state = {
      mahasiswa: []
   }

   setNullState = () => {
      this.setState({
         mahasiswa: {
            nama: '',
            prodi: '',
            kelas: '',
            npm: ''
         }
      })
   }

   handleNpmChange = (e) => {
      let npmInput = e.target.value

      if (npmInput !== '' && npmInput.length === 10) {
         axios.get('https://data.staner.id/api20/mahasiswa?access_token=stanerid&npm=' + npmInput)
            .then(res => {
               let mahasiswaData = res.data.data[0]
               this.setState({
                  mahasiswa: {
                     nama: mahasiswaData.nama,
                     prodi: mahasiswaData.prodi,
                     kelas: mahasiswaData.kelas,
                     npm: mahasiswaData.npm
                  }
               })
            }).catch(err => {
               this.setNullState()
            })
      } else {
         this.setNullState()
      }
   }

   render() {
      return (
      <Fragment>
         <Helmet>
            <title>Tool Ujian Universal</title>
         </Helmet>
         <NavigationBar />
         <div id="section" className="container">
            <div className="row justify-content-center">
               <div className="card shadow-sm">
                  <div className="card-body">
                     <div className="row">
                           <div className="col-md-6">
                              <div className="form-group">
                              <small className="font-weight-bold">Masukkan NPM</small>
                              <input type="number" placeholder="No. Pokok Mahasiswa" className="form-control" onChange={this.handleNpmChange} />
                              </div>
                           
                              <div className="form-group text-center mt-4 mb-0">
                                 <img src={user} height="72" width="72" alt={this.state.mahasiswa.nama || 'Not Found'} />
                              </div>
                              <div className="form-group mt-0 mb-0 text-center">
                                 <span className="font-weight-bolder">{this.state.mahasiswa.nama || 'Not Found'}</span>
                              </div>
                              <div className="form-group mt-0 mb-0 text-center">
                                    <span>{this.state.mahasiswa.prodi}</span>
                              </div>
                              <div className="form-group mt-0 mb-0 text-center">
                                    <span>{this.state.mahasiswa.npm}</span>
                              </div>
                              <div className="form-group mt-0 mb-0 text-center">
                                    <span>{this.state.mahasiswa.kelas}</span>
                              </div>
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
