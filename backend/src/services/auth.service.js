const users = [
  {
    id: "USR-001",
    username: "admin",
    password: "admin123",
    role: "admin",
    organization: "Org1MSP",
  },
  {
    id: "USR-002",
    username: "manager1",
    password: "manager123",
    role: "manager",
    organization: "Org1MSP",
  },
  {
    id: "USR-003",
    username: "user1",
    password: "user123",
    role: "user",
    organization: "Org2MSP",
  },
];

const authenticateUser = (username, password) => {
  return users.find(
    (user) =>
      user.username === username &&
      user.password === password
  );
};

const getUserById = (id) => {
  return users.find((user) => user.id === id);
};

module.exports = {
  authenticateUser,
  getUserById,
};