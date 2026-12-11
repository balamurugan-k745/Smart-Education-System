package com.smartedu.repository;

import com.smartedu.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    @Query("SELECT s FROM Student s WHERE s.parent.id = :parentId")
    List<Student> findByParentId(@Param("parentId") Long parentId);

    long countByStatus(String status);
}