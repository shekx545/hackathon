

const Dashboard = () => {
  return (
    <div>
      <h2>Dashboard</h2>
      <div>
        {dashboard_list.map((item, index) => {
          return (
            <div>
              <div>
                <h2>{item.h2}</h2>
                <p>{item.p}</p>
                <br />
                <h3>{item.h3}</h3>
              </div>
              <img src="" alt="" />
            </div>
          );
        })};
      </div>
    </div>
  );
};

export default Dashboard;