import Home from './pages/home/Home';
import styles from './App.module.css';

const App: React.FC = () => {
  return (
    <div className={styles.app}>
      <Home />
    </div>
  );
};

export default App;
