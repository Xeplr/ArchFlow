// The model for maintenance records — how values are shaped between your code and
// the "maintenances" table, like Sequelize's getters and setters.
//
// Register with @xeplr/factory:  factory.init({ knex, models: [require('./maintenance.model')] })
//
// Used everywhere: the screens' routes and factory.table('maintenances'). Models shape
// data; the functions its events name decide behaviour.

var { FactoryModel } = require('@xeplr/factory');

class MaintenanceModel extends FactoryModel {
  static table = 'maintenances';

  // Per field: set(value, values) before it is written, get(value, row) after it is read.
  //   tags: { set: (v) => (Array.isArray(v) ? v.join(',') : v), get: (v) => (v ? v.split(',') : []) }
  static fields = {};

  /** Every value about to be written. Override for more than one field at a time. */
  static toDb(values) {
    return super.toDb(values);
  }

  /** Every row just read. */
  static fromDb(row) {
    return super.fromDb(row);
  }
}

module.exports = MaintenanceModel;
