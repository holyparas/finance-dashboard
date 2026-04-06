const recordService = require("../services/record.service");

exports.createRecord = async (req, res, next) => {
  try {
    const record = await recordService.createRecord(req.body);

    res.status(201).json({
      message: "Record created",
      data: record,
    });
  } catch (err) {
    next(err);
  }
};

exports.getAllRecords = async (req, res, next) => {
  try {
    const records = await recordService.getAllRecords(req.query);

    res.status(200).json({
      data: records,
    });
  } catch (error) {
    next(error);
  }
};

exports.getRecordById = async (req, res, next) => {
  try {
    const record = await recordService.getRecordById(req.params.id);
    res.status(200).json({
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateRecord = async (req, res, next) => {
  try {
    const updated = await recordService.updateRecord(req.params.id, req.body);

    res.status(200).json({
      message: "Record updated",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteRecord = async (req, res, next) => {
  try {
    await recordService.deleteRecord(req.params.id);

    res.status(200).json({
      message: "record deleted",
    });
  } catch (error) {
    next(error);
  }
};
