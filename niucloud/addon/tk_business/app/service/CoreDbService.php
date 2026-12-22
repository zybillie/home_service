<?php
// +----------------------------------------------------------------------
// | Author:微信号：gdsm007
// +----------------------------------------------------------------------

namespace addon\tk_business\app\service;


use PDO;
use PDOException;

/**
 * 封装PDO类
 */
class CoreDbService
{
    private $pdo;
    private $tablePrefix;

    /**
     * @param $dbConfig
     */
    public function __construct($dbConfig)
    {
        $host = $dbConfig['hostname'];
        if (isset($dbConfig['hostport'])) {
            $host .= ':' . $dbConfig['hostport'];
        }

        $dsn = "mysql:host={$host};dbname={$dbConfig['database']};charset=utf8";
        $this->pdo = new PDO($dsn, $dbConfig['username'], $dbConfig['password']);
        $this->tablePrefix = $dbConfig['prefix'] ?? '';
    }

    private function table($table)
    {
        return "`{$this->tablePrefix}{$table}`";
    }
    /**
     * 检查数据库连接信息是否正确
     * @return bool
     */
    public function checkConnection()
    {
        try {
            // 尝试执行一个简单的查询来检查连接
            $this->pdo->query('SELECT 1');
            return true; // 如果没有异常抛出，连接是成功的
        } catch (PDOException $e) {
            // 捕获到异常，说明连接失败
            throw new \Exception('数据库连接失败: ' . $e->getMessage());
        }
    }
    public function query($sql)
    {
        $stmt = $this->pdo->query($sql);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * @Notes:获取一条数据
     * @Interface getOne
     * @param $table
     * @param $conditions
     * @param $fields
     * @return mixed|null
     * @author: TK
     * @Time: 2024/7/22   上午12:00
     */
    public function getOne($table, $conditions = [], $fields = '*')
    {
        $where = $this->buildWhere($conditions);
        $sql = "SELECT {$fields} FROM " . $this->table($table) . " WHERE {$where} LIMIT 1";
        return $this->query($sql)[0] ?? null;
    }

    /**
     * @Notes:获取所有数据
     * @Interface getAll
     * @param $table
     * @param $conditions
     * @param $fields
     * @param $limit
     * @return array|false
     * @author: TK
     * @Time: 2024/7/22   上午12:00
     */
    public function getAll($table, $conditions = [], $fields = '*', $limit = null)
    {
        $where = $this->buildWhere($conditions);
        $sql = "SELECT {$fields} FROM " . $this->table($table) . " WHERE {$where}" . ($limit ? " LIMIT {$limit}" : '');
        return $this->query($sql);
    }

    /**
     * @Notes:插入数据返回主键ID
     * @Interface insert
     * @param $table
     * @param $data
     * @return false|string
     * @author: TK
     * @Time: 2024/7/22   上午12:00
     */
    public function insert($table, $data)
    {
        $fields = implode('`, `', array_keys($data));
        $values = implode(', ', array_map([$this->pdo, 'quote'], array_values($data)));
        $sql = "INSERT INTO " . $this->table($table) . " (`{$fields}`) VALUES ({$values})";
        $this->pdo->exec($sql);
        return $this->pdo->lastInsertId(); // 返回最后插入的ID
    }

    public function getLastInsertId()
    {
        return $this->pdo->lastInsertId(); // 获取最后插入的ID
    }
    /**
     * 获取指定表最后插入记录的自增ID
     * @param string $table 表名
     * @return string
     */
    public function getLastInsertIdForTable($table)
    {
        // 在 MySQL 中，你可以直接使用 lastInsertId，无需指定表名
        // 对于其他数据库系统，可能需要特定的 SQL 查询
        return $this->pdo->lastInsertId($table); // 尝试传递表名，但请注意，不是所有的数据库系统都支持这一点
    }
    /**
     * @Notes:更新数据
     * @Interface update
     * @param $table
     * @param $data
     * @param $conditions
     * @return false|int
     * @author: TK
     * @Time: 2024/7/22   上午12:01
     */
    public function update($table, $data, $conditions)
    {
        $set = '';
        foreach ($data as $field => $value) {
            $set .= ", `{$field}` = " . $this->pdo->quote($value);
        }
        $set = substr($set, 2);
        $where = $this->buildWhere($conditions);
        $sql = "UPDATE " . $this->table($table) . " SET {$set} WHERE {$where}";
        return $this->pdo->exec($sql);
    }

    /**
     * @Notes:删除数据
     * @Interface delete
     * @param $table
     * @param $conditions
     * @return false|int
     * @author: TK
     * @Time: 2024/7/22   上午12:01
     */
    public function delete($table, $conditions)
    {
        $where = $this->buildWhere($conditions);
        $sql = "DELETE FROM " . $this->table($table) . " WHERE {$where}";
        return $this->pdo->exec($sql);
    }

    private function buildWhere($conditions)
    {
        if (empty($conditions)) {
            return '1';
        }
        $where = '';
        foreach ($conditions as $field => $value) {
            $where .= " AND `{$field}` = " . $this->pdo->quote($value);
        }
        return substr($where, 4);
    }
    /**
     * @Notes:一对一关联查询
     * @Interface getOneToOne
     * @return array|false
     * @author: TK
     * @Time: 2024/7/22   上午12:01
     */
    public function getOneToOne($mainTable,$mainField, $relatedTable,$relatedField, $mainConditions = [],$relatedConditions = [], $fields = '*',$limit = null)
    {
        $mainWhere =$this->buildWhere($mainConditions);
        $relatedWhere =$this->buildWhere($relatedConditions);
        $sql = "SELECT {$fields} FROM " . $this->table($mainTable) . " AS mt 
        JOIN " . $this->table($relatedTable) . " AS rt ON mt.{$mainField} = rt.{$relatedField} 
        WHERE {$mainWhere} AND {$relatedWhere}" . ($limit ? " LIMIT {$limit}" : '');
        return $this->query($sql);
    }

    /**
     * @Notes:一对多
     * @Interface getOneToMany
     * @return array|false
     * @author: TK
     * @Time: 2024/7/22   上午12:01
     */
    public function getOneToMany($mainTable, $mainField, $relatedTable, $relatedField, $mainConditions = [], $relatedConditions = [], $fields = '*', $limit = null)
    {
        $mainWhere = $this->buildWhere($mainConditions);
        $relatedWhere = $this->buildWhere($relatedConditions);
        $sql = "SELECT {$fields} FROM " . $this->table($mainTable) . " AS mt 
            JOIN " . $this->table($relatedTable) . " AS rt ON mt.{$mainField} = rt.{$relatedField} 
            WHERE {$mainWhere} AND {$relatedWhere}" . ($limit ? " LIMIT {$limit}" : '');
        return $this->query($sql);
    }

    /**
     * @Notes:多对多
     * @Interface getManyToMany
     * @return array|false
     * @author: TK
     * @Time: 2024/7/22   上午12:01
     */
    public function getManyToMany($mainTable, $mainField, $pivotTable, $pivotMainField, $pivotRelatedField, $relatedTable, $relatedField, $mainConditions = [], $relatedConditions = [], $fields = '*', $limit = null)
    {
        $mainWhere = $this->buildWhere($mainConditions);
        $relatedWhere = $this->buildWhere($relatedConditions);
        $sql = "SELECT {$fields} FROM " . $this->table($mainTable) . " AS mt 
            JOIN " . $this->table($pivotTable) . " AS pt ON mt.{$mainField} = pt.{$pivotMainField} 
            JOIN " . $this->table($relatedTable) . " AS rt ON pt.{$pivotRelatedField} = rt.{$relatedField} 
            WHERE {$mainWhere} AND {$relatedWhere}" . ($limit ? " LIMIT {$limit}" : '');
        return $this->query($sql);
    }

    /**
     * @Notes:事务开始
     * @Interface beginTransaction
     * @return bool
     * @author: TK
     * @Time: 2024/7/22   上午12:02
     */
    public function beginTransaction()
    {
        return $this->pdo->beginTransaction();
    }

    /**
     * @Notes:事务确认保存
     * @Interface commit
     * @return bool
     * @author: TK
     * @Time: 2024/7/22   上午12:02
     */
    public function commit()
    {
        return $this->pdo->commit();
    }

    /**
     * @Notes:事务回滚
     * @Interface rollBack
     * @return bool
     * @author: TK
     * @Time: 2024/7/22   上午12:03
     */
    public function rollBack()
    {
        return $this->pdo->rollBack();
    }

}