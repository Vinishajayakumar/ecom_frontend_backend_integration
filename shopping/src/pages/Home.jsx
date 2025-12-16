import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Hero onShopNow={() => navigate('/products')} />
    </div>
  );
};

export default Home;