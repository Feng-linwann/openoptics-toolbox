# Contributing / 贡献指南

Bug reports should include the module, input values with units, observed output, expected output, and how the reference was obtained. Please avoid uploading private or competition-confidential data.

Before proposing a formula change, document its sign convention, unit convention, assumptions and source or derivation. Add at least one reproducible numerical test and run `node tests/core.test.cjs`. For interface changes, verify the mobile layout and JSON export. Do not present simulated data as physical measurements.

提交问题时请提供模块、带单位的输入、实际输出、预期输出及验证依据。修改公式时应给出符号与单位约定、适用条件及推导或参考资料，并补充可复现测试。避免公开未获许可的竞赛数据与个人信息。
