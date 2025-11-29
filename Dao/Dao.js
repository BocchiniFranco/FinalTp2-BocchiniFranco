class Dao {
    data=[{
        id:1,
        nombre:"Franco",
        apellido:"Bocchini" 
        //intruducir datos provistos
    }];
    getAll=async () => {
        return this.data;
    }
    getById = async () => {};

  create = async (info) => {
    this.data.push(info);
    return this.data;
  };

  update = async () => {};

  delete = async () => {};
    
}
export default Dao;