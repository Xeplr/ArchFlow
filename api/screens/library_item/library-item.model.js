// The model for library item records — how values are shaped between your code and
// the "library_items" table, like Sequelize's getters and setters.
//
// Register with @xeplr/factory:  factory.init({ knex, models: [require('./library-item.model')] })
//
// Used everywhere: the screens' routes and factory.table('library_items'). Models shape
// data; the functions its events name decide behaviour.

var { FactoryModel } = require('@xeplr/factory');

class LibraryItemModel extends FactoryModel {
  static table = 'library_items';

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

module.exports = LibraryItemModel;
