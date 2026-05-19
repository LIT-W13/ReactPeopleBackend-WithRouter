import { Route, Routes } from 'react-router-dom';
import AddPage from './Pages/AddPage';
import Layout from './components/Layout';
import HomePage from './Pages/HomePage';
import EditPage from './Pages/EditPage';

function App() {
    return (
        <Layout>
            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/add' element={<AddPage />} />
                <Route path='/edit/:id' element={<EditPage />}/>
            </Routes>
        </Layout>
    )
}

export default App;