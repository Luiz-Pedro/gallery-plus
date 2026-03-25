import { BrowserRouter, Route, Routes } from 'react-router'
import LayoutMain from './pages/layout-main';
import PageHome from './pages/page-home';
import PagePhotoDetails from './pages/page-photo-details';

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<LayoutMain />}>
					<Route index element={<PageHome />}/> 
					<Route path='/photos/:id' element={<PagePhotoDetails />}/> 
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
