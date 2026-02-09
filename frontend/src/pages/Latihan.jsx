// const [cars, setCars] = useState([]);
// const [loading, setLoading] = useState(false);
// const [error, setError] = useState(null);

// useEffect(() => {
//   const fetchCars = async () => {
//     setLoading(true);
//     setError(null);

//     try {
//       const res = await fetch("https-api");
//       const data = await res.json();
//       setCars(data);
//     } catch (err) {
//       setError("Gagal mengambil data mobil");
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchCars();
// }, []);

