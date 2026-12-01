const rolRepository = require("../repositories/rolRepository");

async function listarRoles() {
  return rolRepository.listarRoles();
}

module.exports = {
  listarRoles,
};
